// Business details used across the whole site. Change them here once.
// Anything left empty ('') simply doesn't appear on the site.
export const site = {
  name: 'Larkfield RCM',
  shortName: 'Larkfield RCM',
  email: 'info@larkfieldbilling.com',
  phone: '+34 602 307610',
  hours: '', // for example 'Monday to Friday, 8 am to 5 pm Central'
  address: '', // street address, shown above the state
  location: 'USA',
  subOffices: ['Barcelona', 'Pakistan'],
  social: {
    LinkedIn: '',
    Facebook: '',
    Instagram: '',
  },
  formEndpoint: (import.meta.env.VITE_FORM_ENDPOINT ?? '') as string,
}
