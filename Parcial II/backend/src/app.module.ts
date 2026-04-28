import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import ormConfig from './config/orm.config';

import { Materia } from './materia/model/materia.model';
import { MateriaController } from './materia/shared/materia.controller';
import { MateriaService } from './materia/shared/materia.service';

@Module({
imports:[

ConfigModule.forRoot({
isGlobal:true,
load:[ormConfig]
}),

TypeOrmModule.forRootAsync({
useFactory:ormConfig
}),

TypeOrmModule.forFeature([
Materia
])

],

controllers:[
MateriaController
],

providers:[
MateriaService
]

})
export class AppModule {}