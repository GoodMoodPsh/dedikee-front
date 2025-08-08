function getColorFromCssVariables(name: string): string {
  return getComputedStyle(document.body).getPropertyValue(name);
}

export const PRIMARY_COLOR = getColorFromCssVariables('--bs-primary');
export const BLACK_COLOR = getColorFromCssVariables('--bs-black');
export const WHITE_COLOR = getColorFromCssVariables('--bs-white');
export const GREY_COLOR = '#ababac';
