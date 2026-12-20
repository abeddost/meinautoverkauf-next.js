'use client';

import Image from 'next/image';
import React, { useState, useEffect, useRef, useLayoutEffect, useCallback } from 'react';
import { Arrow } from './Arrow';
import VehiclePicker, { BrandMark, QuickBrands, CarProfile } from './VehiclePicker';
import { OPEN_BRAND_PICKER_EVENT, takePendingBrandPicker } from '@/lib/brandPicker';
import { CarDetails, ValuationResult } from '@/types';
import { getCarValuation, getValuationErrorMessage } from '@/geminiService';
import { setPendingPhotoPromise } from '@/lib/pendingPhotoUpload';
import type { ValuationOptionsData } from '@/lib/valuationOptionsData';

// Mirrors OTHER_BRAND / OTHER_MODEL in lib/valuationOptionsData.ts. Duplicated (not imported)
// so the large options module stays in its lazily loaded chunk.
const OTHER_BRAND = '__other_brand__';
const OTHER_MODEL = '__other_model__';

interface ValuationFormProps {
  active: boolean;
  setActive: (active: boolean) => void;
  onValuationComplete: (details: CarDetails, result: ValuationResult) => void;
  /** If provided, form will navigate to analyzing page with formData instead of calling API inline. */
  onValuationSubmit?: (formData: CarDetails) => void;
}

type FormPage = 1 | 2 | 3 | 4 | 5;
const CONTACT_FIELDS = ['firstName', 'lastName', 'email', 'phone', 'desiredPrice'] as const;
type ContactField = (typeof CONTACT_FIELDS)[number];
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
const VALUATION_REQUEST_ID_STORAGE_KEY = 'valuation_request_id';

let valuationOptionsPromise: Promise<ValuationOptionsData> | null = null;

const loadValuationOptions = async (): Promise<ValuationOptionsData> => {
  if (!valuationOptionsPromise) {
    valuationOptionsPromise = import('@/lib/valuationOptionsData')
      .then((module) => module.VALUATION_OPTIONS_DATA)
      .catch((error) => {
        valuationOptionsPromise = null;
        throw error;
      });
  }
  return valuationOptionsPromise;
};

const ValuationForm: React.FC<ValuationFormProps> = ({
  active,
  setActive,
  onValuationComplete,
  onValuationSubmit,
}) => {
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('Berechnung läuft …');
  const [currentPage, setCurrentPage] = useState<FormPage>(1);
  const [formData, setFormData] = useState<CarDetails>({
    brand: '',
    model: '',
    variant: '',
    year: '',
    mileage: '',
    fuelType: '',
    transmission: '',
    power: '',
    bodyType: '',
    condition: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    desiredPrice: '',
    vin: '',
    doors: '',
    postalCode: '',
    color: '',
    knownDamages: '',
    images: [],
  });
  const [picker, setPicker] = useState<'brand' | 'body' | null>(null);
  const [optionError, setOptionError] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const wasActive = useRef(false);

  useIsomorphicLayoutEffect(() => {
    if (!active && !wasActive.current) return;
    wasActive.current = active;
    const target = panel.current;
    if (!target) return;
    target.querySelector('h2')?.focus({ preventScroll: true });
    const bounds = target.getBoundingClientRect();
    if (bounds.top < 88 || bounds.bottom > window.innerHeight || !active) {
      const hero = target.closest('.courtyard');
      const fits = hero && hero.clientHeight + 88 <= window.innerHeight;
      (active && !fits ? target : hero)?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }, [active, currentPage]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [photoPreviewUrls, setPhotoPreviewUrls] = useState<string[]>([]);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [touchedFields, setTouchedFields] = useState<Record<string, boolean>>({});
  const [dirtyFields, setDirtyFields] = useState<Record<string, boolean>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [contactValidationEnabled, setContactValidationEnabled] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [optionsData, setOptionsData] = useState<ValuationOptionsData | null>(null);
  const [optionsLoading, setOptionsLoading] = useState(false);
  const [brandIsOther, setBrandIsOther] = useState(false);
  const [modelIsOther, setModelIsOther] = useState(false);
  const submitInFlightRef = useRef(false);
  const journeyRequestIdRef = useRef<string | null>(null);

  const createSafeId = () =>
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now()}_${Math.random().toString(16).slice(2)}`;

  const clearJourneyRequestId = () => {
    journeyRequestIdRef.current = null;
    if (typeof window !== 'undefined') {
      window.sessionStorage.removeItem(VALUATION_REQUEST_ID_STORAGE_KEY);
    }
  };

  const getOrCreateJourneyRequestId = () => {
    if (journeyRequestIdRef.current) return journeyRequestIdRef.current;

    if (typeof window !== 'undefined') {
      const fromSession = window.sessionStorage.getItem(VALUATION_REQUEST_ID_STORAGE_KEY);
      if (fromSession?.trim()) {
        journeyRequestIdRef.current = fromSession.trim();
        return journeyRequestIdRef.current;
      }
    }

    const nextId = createSafeId();
    journeyRequestIdRef.current = nextId;
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(VALUATION_REQUEST_ID_STORAGE_KEY, nextId);
    }
    return nextId;
  };

  const ensureOptionsLoaded = useCallback(async (): Promise<ValuationOptionsData> => {
    if (optionsData) return optionsData;
    setOptionsLoading(true);
    setOptionError(false);
    try {
      const loaded = await loadValuationOptions();
      setOptionsData(loaded);
      return loaded;
    } finally {
      setOptionsLoading(false);
    }
  }, [optionsData]);

  const handleOptionsIntent = useCallback(() => {
    if (optionsData || optionsLoading) return;
    void ensureOptionsLoaded().catch(() => setOptionError(true));
  }, [ensureOptionsLoaded, optionsData, optionsLoading]);

  // The header's "Auto verkaufen" button opens the brand list (see lib/brandPicker).
  const handleOptionsIntentRef = useRef(handleOptionsIntent);
  handleOptionsIntentRef.current = handleOptionsIntent;
  useEffect(() => {
    const openBrandPicker = () => {
      handleOptionsIntentRef.current();
      setPicker('brand');
    };
    if (takePendingBrandPicker()) openBrandPicker();
    window.addEventListener(OPEN_BRAND_PICKER_EVENT, openBrandPicker);
    return () => window.removeEventListener(OPEN_BRAND_PICKER_EVENT, openBrandPicker);
  }, []);

  // Object URLs for photo preview thumbnails (revoke on cleanup)
  useEffect(() => {
    const urls = selectedFiles.map((f) => URL.createObjectURL(f));
    setPhotoPreviewUrls(urls);
    return () => urls.forEach((u) => URL.revokeObjectURL(u));
  }, [selectedFiles]);

  useIsomorphicLayoutEffect(() => {
    if (currentPage !== 5) {
      return;
    }
    setSubmitAttempted(false);
    setContactValidationEnabled(false);
    setTouchedFields((prev) => {
      const next = { ...prev };
      CONTACT_FIELDS.forEach((field) => {
        delete next[field];
      });
      return next;
    });
    setDirtyFields((prev) => {
      const next = { ...prev };
      CONTACT_FIELDS.forEach((field) => {
        delete next[field];
      });
      return next;
    });
    setFieldErrors((prev) => {
      const next = { ...prev };
      CONTACT_FIELDS.forEach((field) => {
        delete next[field];
      });
      return next;
    });
  }, [currentPage]);

  useEffect(() => {
    if (currentPage === 5) return;
    submitInFlightRef.current = false;
    clearJourneyRequestId();
  }, [currentPage]);

  useEffect(() => {
    if (optionsData) return;

    let timeoutId: number | null = null;
    let idleId: number | null = null;
    const w = window as Window & {
      requestIdleCallback?: (
        callback: (deadline: { didTimeout: boolean; timeRemaining: () => number }) => void,
        options?: { timeout: number },
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof w.requestIdleCallback === 'function') {
      idleId = w.requestIdleCallback(
        () => {
          void ensureOptionsLoaded().catch(() => setOptionError(true));
        },
        { timeout: 1500 },
      );
    } else {
      timeoutId = window.setTimeout(() => {
        void ensureOptionsLoaded().catch(() => setOptionError(true));
      }, 600);
    }

    return () => {
      if (idleId !== null && typeof w.cancelIdleCallback === 'function') {
        w.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [ensureOptionsLoaded, optionsData]);

  const isContactField = (field: string): field is ContactField => CONTACT_FIELDS.includes(field as ContactField);

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name } = e.target;
    let { value } = e.target;
    const fromSelect = e.target.tagName === 'SELECT';
    let switchedToOther = false;

    if (fromSelect && name === 'model') {
      switchedToOther = value === OTHER_MODEL;
      setModelIsOther(switchedToOther);
    }
    if (switchedToOther) value = '';

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'model' && fromSelect ? { variant: '' } : {}),
    }));

    if (switchedToOther) {
      // Switching to free text shows an empty input; don't flag it before the user has typed.
      setFieldError(name, '');
      return;
    }
    setDirtyFields((prev) => ({ ...prev, [name]: true }));
    const shouldValidateLive = submitAttempted || touchedFields[name] || dirtyFields[name];
    if (shouldValidateLive || fieldErrors[name]) {
      setFieldError(name, validateField(name, value));
    }
  };

  const isFieldValid = (field: string, value?: string) => {
    const fieldValue = value ?? String(formData[field as keyof CarDetails] ?? '');
    switch (field) {
      case 'postalCode':
        return !!fieldValue && fieldValue.length === 5;
      case 'condition':
        return !!fieldValue;
      case 'brand':
      case 'model':
        // These can be typed by hand ("Andere Marke" / "Anderes Modell"), so ignore whitespace.
        return Boolean(fieldValue.trim());
      case 'year':
      case 'power':
      case 'bodyType':
      case 'transmission':
      case 'doors':
      case 'mileage':
      case 'fuelType':
      case 'firstName':
      case 'lastName':
      case 'email':
      case 'phone':
      case 'desiredPrice':
        return Boolean(fieldValue);
      default:
        return true;
    }
  };

  const validateField = (field: string, value?: string) => {
    if (isFieldValid(field, value)) return '';
    switch (field) {
      case 'brand':
        return 'Bitte Marke wählen.';
      case 'model':
        return 'Bitte Modell wählen.';
      case 'year':
        return 'Bitte Erstzulassung wählen.';
      case 'power':
        return 'Bitte Motorleistung wählen.';
      case 'bodyType':
        return 'Bitte Karosserieform wählen.';
      case 'doors':
        return 'Bitte Türenanzahl wählen.';
      case 'transmission':
        return 'Bitte Getriebeart wählen.';
      case 'mileage':
        return 'Bitte Laufleistung wählen.';
      case 'fuelType':
        return 'Bitte Kraftstoff wählen.';
      case 'condition':
        return 'Bitte Zustand auswählen.';
      case 'postalCode':
        return 'Bitte 5-stellige PLZ eingeben.';
      case 'firstName':
        return 'Bitte Vorname eingeben.';
      case 'lastName':
        return 'Bitte Nachname eingeben.';
      case 'email':
        return 'Bitte E-Mail eingeben.';
      case 'phone':
        return 'Bitte Handynummer eingeben.';
      case 'desiredPrice':
        return 'Bitte Preisvorstellung eingeben.';
      case 'images':
        return 'Maximal 5 Bilder erlaubt.';
      default:
        return 'Bitte Feld ausfüllen.';
    }
  };

  const setFieldError = (field: string, message: string) => {
    setFieldErrors((prev) => {
      const next = { ...prev };
      if (message) {
        next[field] = message;
      } else {
        delete next[field];
      }
      return next;
    });
  };

  const handleBlur = (field: string) => {
    setTouchedFields((prev) => ({ ...prev, [field]: true }));
    setDirtyFields((prev) => ({ ...prev, [field]: true }));
    if (isContactField(field)) {
      setContactValidationEnabled(true);
    }
    setFieldError(field, validateField(field));
  };

  const selectBrand = (brand: string) => {
    handleOptionsIntent();
    if (brand !== formData.brand || brandIsOther) {
      const other = brand === OTHER_BRAND;
      setBrandIsOther(other);
      setModelIsOther(other);
      setFormData((prev) => ({ ...prev, brand: other ? '' : brand, model: '', variant: '' }));
      setFieldError('brand', '');
      setFieldError('model', '');
    }
    setPicker(null);
    setActive(true);
  };

  const updatePhotos = (files: File[], error = '') => {
    setSelectedFiles(files);
    setFormData((prev) => ({ ...prev, images: files.map((file) => file.name) }));
    setFieldError('images', error);
  };

  const requiredByPage: Record<number, string[]> = {
    1: ['brand', 'model', 'year'],
    2: ['power', 'bodyType', 'transmission', 'doors'],
    3: ['mileage', 'condition', 'fuelType'],
    4: ['postalCode'],
    5: [...CONTACT_FIELDS],
  };

  const focusFirstError = (errors: Record<string, string>) => {
    const first = Object.keys(errors)[0];
    if (!first) return false;
    const id = first === 'brand' && brandIsOther ? 'brand-custom' : first;
    // The fields are already mounted. Deferring focus can interrupt the next edit.
    document.getElementById('form-' + id)?.focus();
    return true;
  };

  const nextPage = () => {
    const required = requiredByPage[currentPage] ?? [];
    const movingToPage5 = currentPage === 4;
    setSubmitAttempted(false);
    if (movingToPage5) {
      setContactValidationEnabled(false);
    }

    setTouchedFields((prev) => {
      const next = { ...prev };
      required.forEach((field) => {
        next[field] = true;
      });
      if (movingToPage5) {
        CONTACT_FIELDS.forEach((field) => {
          delete next[field];
        });
      }
      return next;
    });
    setDirtyFields((prev) => {
      const next = { ...prev };
      if (movingToPage5) {
        CONTACT_FIELDS.forEach((field) => {
          delete next[field];
        });
      }
      return next;
    });
    const errors: Record<string, string> = {};
    required.forEach((field) => {
      const message = validateField(field);
      if (message) errors[field] = message;
    });
    setFieldErrors((prev) => {
      const next = { ...prev };
      required.forEach((field) => {
        if (errors[field]) {
          next[field] = errors[field];
        } else {
          delete next[field];
        }
      });
      if (movingToPage5) {
        CONTACT_FIELDS.forEach((field) => {
          delete next[field];
        });
      }
      return next;
    });
    if (focusFirstError(errors)) return;
    setSubmitError('');
    setCurrentPage((prev) => (prev < 5 ? ((prev + 1) as FormPage) : prev));
  };

  const prevPage = () => {
    setSubmitError('');
    setSubmitAttempted(false);
    setContactValidationEnabled(false);
    setCurrentPage((prev) => (prev > 1 ? ((prev - 1) as FormPage) : prev));
  };

  const submitFinalStep = async () => {
    setSubmitError('');

    // Validate contact details and postal code before submission
    const required = [...requiredByPage[5], 'postalCode'];
    setSubmitAttempted(true);
    setContactValidationEnabled(true);
    setTouchedFields((prev) => {
      const next = { ...prev };
      required.forEach((field) => {
        next[field] = true;
      });
      return next;
    });
    const errors: Record<string, string> = {};
    required.forEach((field) => {
      const message = validateField(field);
      if (message) errors[field] = message;
    });
    setFieldErrors((prev) => {
      const next = { ...prev };
      required.forEach((field) => {
        if (errors[field]) {
          next[field] = errors[field];
        } else {
          delete next[field];
        }
      });
      return next;
    });
    if (focusFirstError(errors)) return;

    if (submitInFlightRef.current) return;
    submitInFlightRef.current = true;
    const analyticsRequestId = getOrCreateJourneyRequestId();

    if (onValuationSubmit) {
      if (selectedFiles.length > 0) {
        const uuid = createSafeId();
        const bucket = 'car-photos';
        const filesSnapshot = [...selectedFiles];
        const uploadPromise: Promise<
          { storagePath: string; originalFilename?: string; contentType?: string; sizeBytes?: number }[]
        > = (async () => {
          const [{ supabase }, { optimizeImageFile }] = await Promise.all([
            import('@/lib/supabase'),
            import('@/lib/imageOptimization'),
          ]);
          const optimizedFiles = await Promise.all(filesSnapshot.map((f) => optimizeImageFile(f)));
          const results = await Promise.all(
            optimizedFiles.map((optimized, i) => {
              const safeName = `${Date.now()}_${i}_${filesSnapshot[i].name.replace(/[^a-zA-Z0-9.-]/g, '_')}`.slice(
                0,
                120,
              );
              const storagePath = `pending/${uuid}/${safeName}`;
              return supabase.storage
                .from(bucket)
                .upload(storagePath, optimized, { contentType: optimized.type, upsert: false })
                .then(({ error: uploadError }) => {
                  if (uploadError) throw new Error(`Upload fehlgeschlagen: ${uploadError.message}`);
                  return {
                    storagePath,
                    originalFilename: filesSnapshot[i].name,
                    contentType: optimized.type,
                    sizeBytes: optimized.size,
                  };
                });
            }),
          );
          return results;
        })().catch((err) => {
          console.error('Background photo upload failed:', err);
          return [];
        });
        setPendingPhotoPromise(uploadPromise);
      }
      try {
        setLoadingMessage('Bewertung wird gestartet …');
        setLoading(true);
        onValuationSubmit(formData);
      } catch {
        submitInFlightRef.current = false;
        setLoading(false);
        setSubmitError('Die Bewertung konnte nicht gestartet werden. Bitte versuchen Sie es erneut.');
      }
      return;
    }
    setLoading(true);
    setLoadingMessage('Berechnung läuft …');
    try {
      const result = await getCarValuation(formData, analyticsRequestId);
      onValuationComplete(formData, result);
    } catch (error: unknown) {
      setSubmitError(getValuationErrorMessage(error));
      setLoading(false);
      submitInFlightRef.current = false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPage < 5) {
      nextPage();
      return;
    }
    await submitFinalStep();
  };

  if (loading) {
    return (
      <div
        className="valuation-card min-h-[280px] flex flex-col items-center justify-center text-center"
        role="status"
      >
        <div
          className="w-12 h-12 border-4 border-slate-200 border-t-brand-orange rounded-full animate-spin mb-4"
          aria-hidden="true"
        />
        <p className="text-slate-600 font-medium">{loadingMessage}</p>
      </div>
    );
  }

  const steps = [
    { label: 'Ihr Fahrzeug', icon: '/form-elements/fahrzeug.webp' },
    { label: 'Technische Daten', icon: '/form-elements/technik.webp' },
    { label: 'Zustand', icon: '/form-elements/zustand.webp' },
    { label: 'Fahrzeugdetails', icon: '/form-elements/details.webp' },
    { label: 'Ihre Kontaktdaten', icon: '/elements/car-valuation.webp' },
  ];
  const step = steps[currentPage - 1];
  const selectClass = 'astra-field dropdown';
  const inputClass = 'astra-field';
  const shouldShowError = (field: string) => {
    const base = Boolean(fieldErrors[field] && (submitAttempted || touchedFields[field]));
    if (!base) return false;
    if (!isContactField(field)) return true;
    return contactValidationEnabled;
  };

  const renderError = (field: string) =>
    shouldShowError(field) && (
      <p id={`err-${field}`} role="alert" className="field-error">
        {fieldErrors[field]}
      </p>
    );

  const optionsReady = optionsData !== null;
  const sortedBrands = optionsData?.sortedBrands ?? [];
  const availableModels = formData.brand && !brandIsOther ? (optionsData?.brandData[formData.brand] ?? []) : [];
  const variantSuggestions =
    !modelIsOther && formData.brand && formData.model
      ? (optionsData?.variantSuggestions[formData.brand]?.[formData.model] ?? [])
      : [];
  const trimFieldOnBlur = (field: 'brand' | 'model' | 'variant') => {
    setFormData((prev) => ({ ...prev, [field]: prev[field].trim() }));
  };
  const years = optionsData?.years ?? [];
  const powerRanges = optionsData?.powerRanges ?? [];
  const bodyTypes = optionsData?.bodyTypes ?? [];
  const transmissions = optionsData?.transmissions ?? [];
  const mileageRanges = optionsData?.mileageRanges ?? [];
  const fuels = optionsData?.fuels ?? [];
  const conditions = optionsData?.conditions ?? [];

  const modal = picker && (
    <VehiclePicker
      mode={picker}
      options={picker === 'brand' ? sortedBrands : bodyTypes}
      value={picker === 'brand' ? formData.brand : formData.bodyType}
      otherBrand={OTHER_BRAND}
      dismiss={() => setPicker(null)}
      pick={(value) => {
        if (picker === 'brand') selectBrand(value);
        else {
          setFormData((prev) => ({ ...prev, bodyType: value }));
          setFieldError('bodyType', '');
          setPicker(null);
        }
      }}
    />
  );

  return (
    <div
      id="bewerten"
      ref={panel}
      className={active ? 'valuation-card' : 'brand-card'}
      onPointerEnter={handleOptionsIntent}
      onFocus={handleOptionsIntent}
    >
      {modal}
      {optionError && (
        <p role="alert" className="field-error">
          Optionen konnten nicht geladen werden.{' '}
          <button type="button" className="underline" onClick={handleOptionsIntent}>
            Erneut versuchen
          </button>
        </p>
      )}
      {!active ? (
        <>
          <h2 tabIndex={-1}>Fahrzeugmarke wählen und kostenlos bewerten</h2>
          <QuickBrands pick={selectBrand} />
          <button
            type="button"
            className="astra-button"
            aria-haspopup="dialog"
            onClick={() => {
              handleOptionsIntent();
              setPicker('brand');
            }}
          >
            Auto bewerten <Arrow />
          </button>
        </>
      ) : (
        <>
          <div className="step-nav">
            <button type="button" onClick={() => (currentPage === 1 ? setActive(false) : prevPage())}>
              <Arrow /> Zurück
            </button>
            <span>
              Schritt {currentPage} von {steps.length}
            </span>
          </div>
          <div className="step-track" aria-hidden="true">
            {steps.map(({ label }, i) => (
              <span key={label} data-filled={i < currentPage} />
            ))}
          </div>
          <div className="step-title">
            <h2 tabIndex={-1} aria-live="polite">
              {step.label}
            </h2>
            <Image unoptimized key={step.icon} src={step.icon} alt="" width="68" height="68" />
          </div>
          <form onSubmit={handleSubmit} noValidate>
            {currentPage === 1 && (
              <div className="valuation-fields" key={currentPage}>
                <div className="relative">
                  <StepLabel label="Automarke" htmlFor="form-brand" />
                  <button
                    id="form-brand"
                    type="button"
                    className="astra-field dropdown"
                    aria-haspopup="dialog"
                    onClick={() => setPicker('brand')}
                  >
                    <BrandMark brand={formData.brand} />
                    {brandIsOther ? 'Andere Marke' : formData.brand}
                  </button>
                  {!brandIsOther && renderError('brand')}
                </div>
                {brandIsOther && (
                  <div className="relative">
                    <StepLabel label="Marke eingeben" htmlFor="form-brand-custom" />
                    <input
                      id="form-brand-custom"
                      name="brand"
                      aria-invalid={shouldShowError('brand')}
                      aria-describedby={shouldShowError('brand') ? 'err-brand' : undefined}
                      type="text"
                      value={formData.brand}
                      onChange={handleSelectChange}
                      onBlur={() => {
                        trimFieldOnBlur('brand');
                        handleBlur('brand');
                      }}
                      maxLength={40}
                      autoComplete="off"
                      autoFocus
                      required
                      placeholder="z. B. Trabant, NSU, Borgward"
                      className={inputClass}
                    />
                    {renderError('brand')}
                  </div>
                )}
                <div className="relative">
                  <StepLabel label={modelIsOther ? 'Modell eingeben' : 'Modellreihe'} htmlFor="form-model" />
                  {modelIsOther ? (
                    <input
                      id="form-model"
                      name="model"
                      aria-invalid={shouldShowError('model')}
                      aria-describedby={shouldShowError('model') ? 'err-model' : undefined}
                      type="text"
                      value={formData.model}
                      onChange={handleSelectChange}
                      onBlur={() => {
                        trimFieldOnBlur('model');
                        handleBlur('model');
                      }}
                      maxLength={40}
                      autoComplete="off"
                      autoFocus={!brandIsOther}
                      required
                      placeholder="z. B. Prinz 4, Isabella"
                      className={inputClass}
                    />
                  ) : (
                    <select
                      id="form-model"
                      name="model"
                      aria-invalid={shouldShowError('model')}
                      aria-describedby={shouldShowError('model') ? 'err-model' : undefined}
                      value={formData.model}
                      onChange={handleSelectChange}
                      onBlur={() => handleBlur('model')}
                      onFocus={handleOptionsIntent}
                      onTouchStart={handleOptionsIntent}
                      disabled={!formData.brand || !optionsReady}
                      required
                      className={selectClass}
                    >
                      <option value="">
                        {!optionsReady
                          ? 'Optionen werden geladen…'
                          : formData.brand
                            ? 'Modell wählen…'
                            : 'Wähle zuerst die Marke'}
                      </option>
                      {formData.brand &&
                        availableModels.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      {formData.brand && optionsReady && <option value={OTHER_MODEL}>Anderes Modell</option>}
                    </select>
                  )}
                  {renderError('model')}
                </div>
                {modelIsOther && !brandIsOther && (
                  <button
                    type="button"
                    onClick={() => {
                      setModelIsOther(false);
                      setFormData((prev) => ({ ...prev, model: '', variant: '' }));
                      setFieldError('model', '');
                    }}
                    className="-mt-1 ml-1 justify-self-start text-xs font-semibold text-[#004d7c] underline underline-offset-2 hover:text-brand-orange"
                  >
                    Zurück zur Modellliste
                  </button>
                )}
                <div className="relative">
                  <StepLabel label="Variante / Motor" optional htmlFor="form-variant" />
                  <input
                    id="form-variant"
                    name="variant"
                    type="text"
                    value={formData.variant}
                    onChange={handleSelectChange}
                    onBlur={() => trimFieldOnBlur('variant')}
                    list={variantSuggestions.length > 0 ? 'form-variant-options' : undefined}
                    disabled={!formData.model.trim()}
                    maxLength={40}
                    autoComplete="off"
                    placeholder={
                      !formData.model
                        ? 'Zuerst Modell wählen'
                        : variantSuggestions.length > 0
                          ? `z. B. ${variantSuggestions.slice(0, 2).join(', ')}`
                          : 'z. B. 320d, 1.6 TDI'
                    }
                    className={inputClass}
                  />
                  {variantSuggestions.length > 0 && (
                    <datalist id="form-variant-options">
                      {variantSuggestions.map((v) => (
                        <option key={v} value={v} />
                      ))}
                    </datalist>
                  )}
                </div>
                <div className="relative">
                  <StepLabel label="Erstzulassung" htmlFor="form-year" />
                  <select
                    id="form-year"
                    name="year"
                    aria-invalid={shouldShowError('year')}
                    aria-describedby={shouldShowError('year') ? 'err-year' : undefined}
                    value={formData.year}
                    onChange={handleSelectChange}
                    onBlur={() => handleBlur('year')}
                    onFocus={handleOptionsIntent}
                    onTouchStart={handleOptionsIntent}
                    required
                    className={selectClass}
                  >
                    <option value="">{optionsReady ? 'Jahr wählen…' : 'Optionen werden geladen…'}</option>
                    {years.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                  {renderError('year')}
                </div>
              </div>
            )}

            {currentPage === 2 && (
              <div className="valuation-fields" key={currentPage}>
                <div className="relative">
                  <StepLabel label="Motorleistung" htmlFor="form-power" />
                  <select
                    id="form-power"
                    name="power"
                    aria-invalid={shouldShowError('power')}
                    aria-describedby={shouldShowError('power') ? 'err-power' : undefined}
                    value={formData.power}
                    onChange={handleSelectChange}
                    onBlur={() => handleBlur('power')}
                    onFocus={handleOptionsIntent}
                    onTouchStart={handleOptionsIntent}
                    required
                    className={selectClass}
                  >
                    <option value="">{optionsReady ? 'Leistung wählen…' : 'Optionen werden geladen…'}</option>
                    {powerRanges.map((p) => (
                      <option key={p.val} value={p.val}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                  {renderError('power')}
                </div>
                <div className="relative">
                  <StepLabel label="Karosserieform" htmlFor="form-bodyType" />
                  <button
                    type="button"
                    id="form-bodyType"
                    aria-haspopup="dialog"
                    data-invalid={shouldShowError('bodyType')}
                    aria-describedby={shouldShowError('bodyType') ? 'err-bodyType' : undefined}
                    className="astra-field dropdown"
                    onClick={() => setPicker('body')}
                  >
                    <CarProfile name={formData.bodyType} />
                    {formData.bodyType || 'Karosserieform wählen…'}
                  </button>
                  {renderError('bodyType')}
                </div>
                {(['doors', 'transmission'] as const).map((field) => (
                  <fieldset
                    key={field}
                    id={`form-${field}`}
                    tabIndex={-1}
                    aria-describedby={shouldShowError(field) ? `err-${field}` : undefined}
                  >
                    <legend className="field-label">
                      {field === 'doors' ? 'Anzahl der Türen' : 'Getriebeart'}
                    </legend>
                    <div className="option-row">
                      {(field === 'doors' ? ['2/3', '4/5', '6/7'] : transmissions).map((option) => (
                        <label key={option}>
                          <input
                            type="radio"
                            name={field}
                            value={option}
                            checked={formData[field] === option}
                            required
                            onChange={handleSelectChange}
                            className="sr-only"
                          />
                          {option}
                        </label>
                      ))}
                    </div>
                    {renderError(field)}
                  </fieldset>
                ))}
              </div>
            )}

            {currentPage === 3 && (
              <div className="valuation-fields" key={currentPage}>
                <div className="relative">
                  <StepLabel label="Laufleistung" htmlFor="form-mileage" />
                  <select
                    id="form-mileage"
                    name="mileage"
                    aria-invalid={shouldShowError('mileage')}
                    aria-describedby={shouldShowError('mileage') ? 'err-mileage' : undefined}
                    value={formData.mileage}
                    onChange={handleSelectChange}
                    onBlur={() => handleBlur('mileage')}
                    onFocus={handleOptionsIntent}
                    onTouchStart={handleOptionsIntent}
                    className={selectClass}
                    required
                  >
                    <option value="">{optionsReady ? 'Laufleistung wählen…' : 'Optionen werden geladen…'}</option>
                    {mileageRanges.map((range) => (
                      <option key={range.val} value={range.val}>
                        {range.label} km
                      </option>
                    ))}
                  </select>
                  {renderError('mileage')}
                </div>
                <div className="relative">
                  <StepLabel label="Antrieb / Kraftstoff" htmlFor="form-fuelType" />
                  <select
                    id="form-fuelType"
                    name="fuelType"
                    aria-invalid={shouldShowError('fuelType')}
                    aria-describedby={shouldShowError('fuelType') ? 'err-fuelType' : undefined}
                    value={formData.fuelType}
                    onChange={handleSelectChange}
                    onBlur={() => handleBlur('fuelType')}
                    onFocus={handleOptionsIntent}
                    onTouchStart={handleOptionsIntent}
                    required
                    className={selectClass}
                  >
                    <option value="">{optionsReady ? 'Kraftstoff wählen…' : 'Optionen werden geladen…'}</option>
                    {fuels.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                  {renderError('fuelType')}
                </div>
                <div className="relative">
                  <StepLabel label="Fahrzeugzustand" />
                  {!optionsReady && <p className="text-xs text-slate-500 ml-1">Optionen werden geladen…</p>}
                  <div
                    className="condition-choices"
                    id="form-condition"
                    tabIndex={-1}
                    aria-describedby={shouldShowError('condition') ? 'err-condition' : undefined}
                    role="group"
                    aria-label="Fahrzeugzustand"
                  >
                    {conditions.map((c) => (
                      <button
                        key={c.val}
                        type="button"
                        aria-pressed={formData.condition === c.val}
                        onClick={() => {
                          setDirtyFields((prev) => ({ ...prev, condition: true }));
                          const shouldValidateLive =
                            submitAttempted || touchedFields.condition || dirtyFields.condition;
                          if (shouldValidateLive || fieldErrors.condition) {
                            setFieldError('condition', validateField('condition', c.val));
                          } else {
                            setFieldError('condition', '');
                          }
                          setFormData((p) => ({ ...p, condition: c.val as CarDetails['condition'] }));
                        }}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                  {renderError('condition')}
                </div>
                <div>
                  <StepLabel label="Bekannte Schäden oder Mängel" optional htmlFor="form-knownDamages" />
                  <textarea
                    id="form-knownDamages"
                    name="knownDamages"
                    value={formData.knownDamages || ''}
                    onChange={(e) => setFormData((prev) => ({ ...prev, knownDamages: e.target.value }))}
                    placeholder="z.B. Kratzer, Delle, Klimaanlage defekt …"
                    rows={2}
                    className={`${inputClass} resize-none`}
                  />
                </div>
              </div>
            )}

            {currentPage === 4 && (
              <div className="valuation-fields" key={currentPage}>
                <div className="relative">
                  <StepLabel label="Postleitzahl (Standort)" htmlFor="form-postalCode" />
                  <input
                    id="form-postalCode"
                    type="text"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    name="postalCode"
                    aria-invalid={shouldShowError('postalCode')}
                    aria-describedby={shouldShowError('postalCode') ? 'err-postalCode' : undefined}
                    value={formData.postalCode || ''}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '').slice(0, 5);
                      setFormData((prev) => ({ ...prev, postalCode: value }));
                      setDirtyFields((prev) => ({ ...prev, postalCode: true }));
                      const shouldValidateLive =
                        submitAttempted || touchedFields.postalCode || dirtyFields.postalCode;
                      if (shouldValidateLive || fieldErrors.postalCode) {
                        setFieldError('postalCode', validateField('postalCode', value));
                      }
                    }}
                    onBlur={() => handleBlur('postalCode')}
                    placeholder="5-stellige PLZ"
                    maxLength={5}
                    className={inputClass}
                    required
                  />
                  {renderError('postalCode')}
                </div>
                <div>
                  <StepLabel label="Fahrgestellnummer (FIN)" optional htmlFor="form-vin" />
                  <input
                    id="form-vin"
                    autoComplete="off"
                    spellCheck={false}
                    type="text"
                    name="vin"
                    value={formData.vin || ''}
                    onChange={handleSelectChange}
                    placeholder="17-stellige FIN / VIN"
                    maxLength={17}
                    className={`${inputClass} uppercase`}
                  />
                </div>
                <details className="extra-fields">
                  <summary>
                    Weitere Angaben <small>(optional)</small>
                    <span>Farbe, TÜV, Vorbesitzer und Inspektion</span>
                  </summary>
                  <div className="paired-fields">
                    <div>
                      <StepLabel label="Farbe" optional htmlFor="form-color" />
                      <input
                        id="form-color"
                        type="text"
                        name="color"
                        value={formData.color || ''}
                        onChange={handleSelectChange}
                        placeholder="z.B. Schwarz, Silber"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <StepLabel label="TÜV" optional htmlFor="form-tuv" />
                      <input
                        id="form-tuv"
                        type="text"
                        name="tuv"
                        value={formData.tuv || ''}
                        onChange={handleSelectChange}
                        placeholder="z.B. 03/2026"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <StepLabel label="Vorbesitzer" optional htmlFor="form-vorbesitzer" />
                      <input
                        id="form-vorbesitzer"
                        inputMode="numeric"
                        type="text"
                        name="vorbesitzer"
                        value={formData.vorbesitzer || ''}
                        onChange={handleSelectChange}
                        placeholder="Anzahl Vorbesitzer"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <StepLabel label="Letzte Inspektion" optional htmlFor="form-letzteInspektion" />
                      <input
                        id="form-letzteInspektion"
                        type="text"
                        name="letzteInspektion"
                        value={formData.letzteInspektion || ''}
                        onChange={handleSelectChange}
                        placeholder="z.B. 06/2025"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </details>
                <div>
                  <label className="photo-upload">
                    <svg
                      width="24"
                      height="24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M3 16v5h18v-5M12 16V3m-6 6 6-6 6 6" />
                    </svg>
                    Fotos hochladen (optional)
                    <small>Bis zu 5 Fotos à 5 MB · JPG, PNG, WebP</small>
                    <input
                      id="form-images"
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => {
                        const newFiles = Array.from(e.target.files || []);
                        e.target.value = '';
                        setDirtyFields((prev) => ({ ...prev, images: true }));
                        const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
                        const invalid = newFiles.filter((f) => !validTypes.includes(f.type));
                        if (invalid.length > 0) {
                          setTouchedFields((prev) => ({ ...prev, images: true }));
                          setFieldError('images', 'Nur JPEG, PNG oder WebP erlaubt.');
                          return;
                        }
                        const oversized = newFiles.filter((f) => f.size > 5 * 1024 * 1024);
                        if (oversized.length > 0) {
                          setTouchedFields((prev) => ({ ...prev, images: true }));
                          setFieldError('images', 'Max. 5 MB pro Foto.');
                          return;
                        }
                        const combined = [...selectedFiles, ...newFiles];
                        const unique = combined.filter(
                          (file, i) =>
                            combined.findIndex((other) => other.name === file.name && other.size === file.size) ===
                            i,
                        );
                        updatePhotos(
                          unique.slice(0, 5),
                          unique.length > 5 ? 'Maximal 5 Bilder erlaubt. Die ersten 5 wurden übernommen.' : '',
                        );
                      }}
                      className="sr-only"
                      aria-label="Fotos hochladen"
                    />
                  </label>
                  {renderError('images')}
                  {selectedFiles.length > 0 && (
                    <div className="flex flex-wrap gap-3 mt-3">
                      {photoPreviewUrls.map((url, idx) => (
                        <button
                          key={url}
                          type="button"
                          className="photo-preview"
                          aria-label={`Foto ${idx + 1} entfernen`}
                          onClick={() => updatePhotos(selectedFiles.filter((_, i) => i !== idx))}
                        >
                          <Image unoptimized src={url} alt="" width={54} height={54} />
                          <span aria-hidden="true">×</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {currentPage === 5 && (
              <div className="valuation-fields" key={currentPage}>
                <div className="paired-fields">
                  <div className="relative">
                    <StepLabel label="Vorname" htmlFor="form-firstName" />
                    <input
                      id="form-firstName"
                      autoComplete="given-name"
                      type="text"
                      name="firstName"
                      aria-invalid={shouldShowError('firstName')}
                      aria-describedby={shouldShowError('firstName') ? 'err-firstName' : undefined}
                      value={formData.firstName}
                      onChange={handleSelectChange}
                      onBlur={() => handleBlur('firstName')}
                      placeholder="Vorname"
                      className={inputClass}
                      required
                    />
                    {renderError('firstName')}
                  </div>
                  <div className="relative">
                    <StepLabel label="Nachname" htmlFor="form-lastName" />
                    <input
                      id="form-lastName"
                      autoComplete="family-name"
                      type="text"
                      name="lastName"
                      aria-invalid={shouldShowError('lastName')}
                      aria-describedby={shouldShowError('lastName') ? 'err-lastName' : undefined}
                      value={formData.lastName}
                      onChange={handleSelectChange}
                      onBlur={() => handleBlur('lastName')}
                      placeholder="Nachname"
                      className={inputClass}
                      required
                    />
                    {renderError('lastName')}
                  </div>
                </div>
                <div className="relative">
                  <StepLabel label="Ihre E-Mail-Adresse" htmlFor="form-email" />
                  <input
                    id="form-email"
                    autoComplete="email"
                    spellCheck={false}
                    type="email"
                    name="email"
                    aria-invalid={shouldShowError('email')}
                    aria-describedby={shouldShowError('email') ? 'err-email' : undefined}
                    value={formData.email}
                    onChange={handleSelectChange}
                    onBlur={() => handleBlur('email')}
                    placeholder="E-Mail-Adresse"
                    className={inputClass}
                    required
                  />
                  {renderError('email')}
                </div>
                <div className="relative">
                  <StepLabel label="Ihre Handynummer" htmlFor="form-phone" />
                  <input
                    id="form-phone"
                    autoComplete="tel"
                    type="tel"
                    name="phone"
                    aria-invalid={shouldShowError('phone')}
                    aria-describedby={shouldShowError('phone') ? 'err-phone' : undefined}
                    value={formData.phone}
                    onChange={handleSelectChange}
                    onBlur={() => handleBlur('phone')}
                    placeholder="Handynummer"
                    className={inputClass}
                    required
                  />
                  {renderError('phone')}
                </div>
                <div className="relative">
                  <StepLabel label="Preisvorstellung (€)" htmlFor="form-desiredPrice" />
                  <input
                    id="form-desiredPrice"
                    inputMode="numeric"
                    type="number"
                    name="desiredPrice"
                    aria-invalid={shouldShowError('desiredPrice')}
                    aria-describedby={shouldShowError('desiredPrice') ? 'err-desiredPrice' : undefined}
                    value={formData.desiredPrice}
                    onChange={(e) => {
                      const value = e.target.value.replace(/[^\d]/g, '');
                      setFormData((prev) => ({ ...prev, desiredPrice: value }));
                      setDirtyFields((prev) => ({ ...prev, desiredPrice: true }));
                      const shouldValidateLive =
                        submitAttempted || touchedFields.desiredPrice || dirtyFields.desiredPrice;
                      if (shouldValidateLive || fieldErrors.desiredPrice) {
                        setFieldError('desiredPrice', validateField('desiredPrice', value));
                      }
                    }}
                    onBlur={() => handleBlur('desiredPrice')}
                    placeholder="Betrag in €"
                    min={0}
                    className={inputClass}
                  />
                  {renderError('desiredPrice')}
                </div>
              </div>
            )}
            <button type="submit" className="astra-button">
              {currentPage === 5 ? 'Preisspanne erhalten' : 'Weiter'} <Arrow />
            </button>
            {submitError && (
              <p className="field-error" role="alert">
                {submitError}
              </p>
            )}
          </form>
        </>
      )}
    </div>
  );
};

function StepLabel({ label, optional, htmlFor }: { label: string; optional?: boolean; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="field-label">
      {label}
      {optional && <small> (optional)</small>}
    </label>
  );
}

export default ValuationForm;
