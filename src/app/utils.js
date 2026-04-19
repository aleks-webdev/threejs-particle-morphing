import {AdditiveBlending, MultiplyBlending, NoBlending, NormalBlending, SubtractiveBlending} from 'three'


export const threeBlendingMode = (mode) => {
  switch (mode) {
    case 'None':
      return NoBlending
    case 'Normal':
      return NormalBlending
    case 'Additive':
      return AdditiveBlending
    case 'Subtractive':
      return SubtractiveBlending
    case 'Multiple':
      return MultiplyBlending
  }
}