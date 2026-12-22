import { IsDefined, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateIncompleteOrderDto {
  @IsOptional()
  @IsString()
  customerName?: string;

  @IsString()
  @IsNotEmpty()
  customerPhone: string;

  @IsOptional()
  @IsString()
  shippingAddress?: string;

  @IsDefined()
  cartItemsJson: unknown;
}
