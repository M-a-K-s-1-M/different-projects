import { IsNotEmpty, IsNumber, IsOptional, IsUUID, Max, Min } from "class-validator";
import { Type } from 'class-transformer';

export class GetMessagesDto {

    @IsUUID()
    @IsNotEmpty()
    chatId!: string;

    @IsOptional()
    @IsUUID()
    cursor?: string;

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    @Min(1)
    @Max(100)
    take: number = 20;
}