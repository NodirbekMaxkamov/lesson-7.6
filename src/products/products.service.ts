import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PrismaService } from 'prisma/prisma.service';
import { MyResponse } from 'src/types';

@Injectable()
export class ProductsService {
  constructor(private prismaService:PrismaService){}
  async create(createProductDto: CreateProductDto):Promise<MyResponse> {
    let insertProduct = await this.prismaService.products.create({data:createProductDto})
    return {message:"Product successfully created !",status:201,id:insertProduct.id};
  }

  async findAll():Promise<CreateProductDto[]> {
    const products = await this.prismaService.products.findMany();
    return products;
  }

  async findOne(id: number):Promise<CreateProductDto | never> {
    const findProduct = await this.prismaService.products.findFirst({where:{id}})
    if(!findProduct) throw new NotFoundException("product not found");
    return findProduct;
  }

  async update(id: number, updateProductDto: UpdateProductDto):Promise<MyResponse | never> {
    const findProduct = await this.prismaService.products.findFirst({where:{id}})
    if(!findProduct) throw new NotFoundException("product not found");
    const updateProduct = await this.prismaService.products.update({where:{id},data:updateProductDto})
    return {message:"Product successfully updated !",status:200,id:updateProduct.id}
  }

  async remove(id: number):Promise<MyResponse | never> {
    const findProduct = await this.prismaService.products.findFirst({where:{id}})
    if(!findProduct) throw new NotFoundException("product not found");
    await this.prismaService.products.delete({where:{id}})
    return {message:"Product successfully deleted !",status:200}
  }
}
