


export function currencyFormatter (numb) {

const formatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});
  

return formatter.format(numb)

}