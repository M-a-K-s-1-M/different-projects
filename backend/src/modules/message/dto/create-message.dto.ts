import { IsString, IsNotEmpty, IsUUID } from 'class-validator';

export class CreateMessageDto {
    @IsString()
    @IsNotEmpty()
    content!: string;

    @IsUUID()
    @IsNotEmpty()
    chatId!: string;

    @IsUUID()
    @IsNotEmpty()
    senderId!: string;
}
