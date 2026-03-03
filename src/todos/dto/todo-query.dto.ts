import { IsOptional, IsIn } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto';

export class TodoQueryDto extends PaginationDto {
  @IsOptional()
  @IsIn(['true', 'false'])
  completed?: 'true' | 'false';
}
