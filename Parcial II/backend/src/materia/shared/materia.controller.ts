import {
Controller,
Get,
Post,
Delete,
Param,
Body,
ParseIntPipe
} from '@nestjs/common';

import { MateriaService } from './materia.service';
import { MateriaDto } from '../dto/materia.dto';

@Controller('v1/materia')
export class MateriaController {

constructor(
private readonly service:MateriaService
){}

@Get()
getAll(){
return this.service.getAll();
}

@Get(':id')
getById(
@Param('id', ParseIntPipe)
id:number
){
return this.service.getById(id);
}

@Post()
save(
@Body() data:MateriaDto
){
return this.service.save(data);
}

@Delete(':id')
delete(
@Param('id', ParseIntPipe)
id:number
){
return this.service.delete(id);
}

}