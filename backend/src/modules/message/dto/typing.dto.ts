import { IsBoolean, IsNotEmpty, IsUUID } from "class-validator";

export class TypingDto {
    @IsUUID()
    @IsNotEmpty()
    chatId!: string;

    @IsUUID()
    @IsNotEmpty()
    userId!: string;

    @IsBoolean()
    isTyping!: boolean;
}