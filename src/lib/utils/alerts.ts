import Swal from 'sweetalert2';
import { i18n } from '@/plugins/i18n';
import { FetchError } from '../fetch';

export function errorAlert(error: unknown): void {
  if (error instanceof FetchError) {
    if (error.code == 'HTTP_403') return;

    const title = 'Error: ' + error.code;
    const text = error.message;
    Swal.fire({
      icon: 'error',
      title: title,
      text: text
    });
  } else {
    Swal.fire({
      icon: 'error',
      title: i18n.global.t('swal.alert'),
      text: (error as Error).message
    });
  }
}

export function successAlert(message: string = ''): void {
  Swal.fire({
    icon: 'success',
    title: i18n.global.t('swal.success'),
    text: message,
    timer: 1500,
    showConfirmButton: false
  });
}

export async function swalWithVueButtons(text: string): Promise<boolean> {
  const result = await Swal.fire({
    title: i18n.global.t('swal.alert'),
    text: text,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: i18n.global.t('swal.yes'),
    cancelButtonText: i18n.global.t('swal.no'),
    customClass: {
      confirmButton:
        'v-btn v-btn--elevated v-theme--light bg-success v-btn--density-default v-btn--size-default v-btn--variant-elevated ma-1',
      cancelButton: 'v-btn v-btn--elevated v-theme--light bg-error v-btn--density-default v-btn--size-default v-btn--variant-elevated ma-1'
    }
  });

  return result.value;
}
