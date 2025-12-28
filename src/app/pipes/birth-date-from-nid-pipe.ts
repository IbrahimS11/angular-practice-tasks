import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'birthDateFromNID',
})
export class BirthDateFromNIDPipe implements PipeTransform {

  transform(NId:string,want:null|'YY'|'DD'|'MM'=null) {
    if(NId.length!=14)
      return null;
    let year = NId.substring(1, 3);
    let month = NId.substring(3, 5);
    let day = NId.substring(5, 7);
    if(want=='YY')
      return year;
    if(want=='MM')
      return month;
    if(want=='DD')
      return day;
    return `${year}-${month}-${day}`;
  }

}
