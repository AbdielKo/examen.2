import {
Injectable,
NotFoundException
} from "@nestjs/common";

import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";

import { Materia } from "../model/materia.model";
import { MateriaDto } from "../dto/materia.dto";

@Injectable()
export class MateriaService {

constructor(
@InjectRepository(Materia)
private readonly repository: Repository<Materia>
){}

getAll(){
return this.repository.find({
order:{
id:'DESC'
}
});
}

getById(id:number){
return this.repository.findOneBy({
id:id
});
}

async save(data:MateriaDto){

if(data.id){

const existe=await this.repository.findOneBy({
id:data.id
});

if(!existe){
throw new NotFoundException('Registro no encontrado');
}

await this.repository.update(
{id:data.id},
data
);

return {
message:'Actualizado correctamente'
};

}

await this.repository.save(data);

return {
message:'Guardado correctamente'
};

}

async delete(id:number){

const existe=await this.repository.findOneBy({
id:id
});

if(!existe){
throw new NotFoundException(
'Registro no encontrado'
);
}

await this.repository.delete(id);

return {
message:'Eliminado correctamente'
};

}

}