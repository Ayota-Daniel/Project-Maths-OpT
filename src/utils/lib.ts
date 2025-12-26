export function bonusPoint(stage: number, sltLen: number, rstLen: number) {
  if (stage <= 10) {
    if ((sltLen - rstLen) / 2 == 3) return 1;
    if ((sltLen - rstLen) / 2 == 2) return 2;
    if ((sltLen - rstLen) / 2 == 1) return 3;
    if ((sltLen - rstLen) / 2 == 0) return 4;
  }
  if (stage <= 20) {
    if ((sltLen - rstLen) / 2 == 2) return 1;
    if ((sltLen - rstLen) / 2 == 1) return 2;
    if ((sltLen - rstLen) / 2 == 0) return 3;
  }
  if (stage > 20) {
    if ((sltLen - rstLen) / 2 == 1) return 1;
    if ((sltLen - rstLen) / 2 == 0) return 2;
  }
  return 0;
}
