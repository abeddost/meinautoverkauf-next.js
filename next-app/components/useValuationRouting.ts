'use client';

import { useRouter } from 'next/navigation';
import type { CarDetails, ValuationResult } from '@/types';
import { savePartialLead } from '@/lib/supabaseFunctions';
import { consumePendingPhotoPromise } from '@/lib/pendingPhotoUpload';
import { setPendingPartialSavePromise } from '@/lib/pendingPartialSave';

/** What happens when the valuation form is sent: save the partial lead, then open the next funnel page. */
export function useValuationRouting() {
  const router = useRouter();

  const handleValuationSubmit = (formData: CarDetails) => {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('booking_data');
      sessionStorage.removeItem('valuation_result');
      sessionStorage.setItem('valuation_form_data', JSON.stringify(formData));
    }

    const partialPromise = consumePendingPhotoPromise().then((photos) =>
      savePartialLead({
        customer: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
        },
        car: {
          brand: formData.brand,
          model: formData.model,
          variant: formData.variant,
          year: formData.year,
          mileage: formData.mileage,
          power: formData.power,
          fuelType: formData.fuelType,
          transmission: formData.transmission,
          bodyType: formData.bodyType,
          condition: formData.condition,
          postalCode: formData.postalCode,
          desiredPrice: formData.desiredPrice || undefined,
          vin: formData.vin,
          doors: formData.doors,
          color: formData.color,
          tuv: formData.tuv,
          vorbesitzer: formData.vorbesitzer,
          letzteInspektion: formData.letzteInspektion,
        },
        photos: photos ?? [],
      })
        .then((r) => r.data?.estimationId ?? null)
        .catch(() => null),
    );
    setPendingPartialSavePromise(partialPromise);

    router.push('/bewertung-laeuft');
  };

  const handleValuationComplete = (details: CarDetails, result: ValuationResult) => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(
        'valuation_result',
        JSON.stringify({ carDetails: details, valuation: result }),
      );
    }
    router.push('/bewertung-ergebnis');
  };

  return { handleValuationSubmit, handleValuationComplete };
}
