/** wa.me link to a customer's number (assumes India +91 when 10 digits). */
export const whatsappLinkTo = (phone: string, text: string): string => {
  let d = phone.replace(/\D/g, '')
  if (d.length === 10) d = `91${d}`
  return `https://wa.me/${d}?text=${encodeURIComponent(text)}`
}
