import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { BorrowStatus } from '@prisma/client';
import { calculateFine } from './fine-calculator';

const FINE_RATE_PER_DAY = Number(
  process.env.FINE_RATE_PER_DAY ?? 50,
);

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const bookIds = [...new Set(dto.bookIds)];

    const books = await this.prisma.book.findMany({
      where: {
        id: { in: bookIds },
      },
      select: {
        id: true,
      },
    });

    if (books.length !== bookIds.length) {
      throw new NotFoundException(
        'One or more selected books could not be found.',
      );
    }

    return this.prisma.$transaction(
      bookIds.map((bookId) =>
        this.prisma.borrowRequest.create({
          data: {
            userId,
            bookId,
          },
          include: {
            book: true,
          },
        }),
      ),
    );
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        book: true,
      },
      orderBy: {
        requestedAt: 'desc',
      },
    });
  }

  async updateStatus(
    id: number,
    dto: UpdateBorrowRequestDto,
  ) {
    const borrowRequest =
      await this.prisma.borrowRequest.findUnique({
        where: { id },
      });

    if (!borrowRequest) {
      throw new NotFoundException(
        'Borrow request not found.',
      );
    }

    const dueDate = dto.dueDate
      ? new Date(dto.dueDate)
      : borrowRequest.dueDate;

    const data: {
      status: BorrowStatus;
      dueDate?: Date;
      returnedAt?: Date;
      fineAmount?: number;
    } = {
      status: dto.status,
    };

    if (dto.dueDate) {
      data.dueDate = dueDate!;
    }

    if (dto.status === BorrowStatus.RETURNED) {
      const returnedAt = new Date();

      data.returnedAt = returnedAt;
      data.fineAmount = dueDate
        ? calculateFine(
            dueDate,
            returnedAt,
            FINE_RATE_PER_DAY,
          )
        : 0;
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        book: true,
      },
    });
  }
}
