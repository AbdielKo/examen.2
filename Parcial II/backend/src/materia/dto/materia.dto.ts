import {
IsNotEmpty,
IsNumber,
IsOptional,
IsString
} from "class-validator";

export class MateriaDto {

@IsOptional()
id?: number;

@IsNotEmpty()
@IsString()
nombre!: string;

@IsNumber()
credito!: number;

@IsNumber()
precio!: number;

@IsOptional()
created_at!: Date;

}