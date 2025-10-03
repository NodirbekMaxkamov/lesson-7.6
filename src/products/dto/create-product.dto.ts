import { IsInt, IsNotEmpty, IsString, Length } from "class-validator"
export class CreateProductDto {
    @IsString({message:'Title string bolishi kerak'})
    @IsNotEmpty({message:"Title bosh bolishi mumkin emas"})
    @Length(3,50, {message:"Title eng kamida 3 ta qiymat kopi bilan 50 ta"})
    title:string;
    @IsInt({message:"Price raqam bolishi kerak"})
    @IsNotEmpty({message:"Price bosh bolishi mumkin emas"})
    price:number
}
