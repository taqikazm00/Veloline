// Business details used across the whole site. Change them here once.
// Anything left empty ('') simply doesn't appear on the site.
export const site = {
  name: 'Veloline MD',
  shortName: 'Veloline MD',
  email: 'info@velolinemd.com',
  phone: '(804) 294-1966',
  barcelonaPhone: '+34 602 307610',
  hours: '', // for example 'Monday to Friday, 8 am to 5 pm Central'
  address: '8587 Cold Harbor Loop, Manassas, VA 20111-2178',
  location: 'USA',
  subOffices: ['Barcelona', 'Pakistan'],
  social: {
    LinkedIn: '',
    Facebook: '',
    Instagram: '',
  },
  formEndpoint: (import.meta.env.VITE_FORM_ENDPOINT ?? '') as string,
}
