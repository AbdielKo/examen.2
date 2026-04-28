import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { BasicService } from "@/app/service/basic.service";
import { MateriaModel } from "../shared/materia.model";

@Component({
standalone:true,
imports:[
CommonModule,
FormsModule
],
templateUrl:'./materia-list.component.html'
})
export class MateriaListComponent implements OnInit {

materias:MateriaModel[]=[];

materia:MateriaModel={
id:0,
nombre:'',
credito:0,
precio:0,
created_at:new Date()
}

totalCreditos:number=0;
totalPrecio:number=0;

constructor(
private service:BasicService
){}

ngOnInit(): void {
this.listar();
}

listar(){
this.service.get('materia')
.subscribe((data:any)=>{

this.materias=data;

this.calcularTotales();

});
}

guardar(){

this.service
.post(
'materia',
this.materia
)
.subscribe(()=>{

this.cancelar();

this.listar();

});

}

editar(item:any){

this.materia={
...item
};

}

eliminar(id:number){

if(
confirm(
'Eliminar registro?'
)
){
this.service
.delete(
`materia/${id}`
)
.subscribe(()=>{
this.listar();
});
}

}

cancelar(){

this.materia={
id:0,
nombre:'',
credito:0,
precio:0,
created_at:new Date()
}

}
////aki estamos sumando el total de todo los creditos y del precio
calcularTotales(){

this.totalCreditos=
this.materias.reduce(
(a,b)=>a+Number(b.credito),
0
);

this.totalPrecio=
this.materias.reduce(
(a,b)=>a+Number(b.precio),
0
);

}

}