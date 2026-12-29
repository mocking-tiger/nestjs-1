import { Controller, Delete, Get, Param, Post, Put, } from '@nestjs/common';

@Controller('movies')
export class MoviesController {
    
    @Get()
    getAll():string{
        return '全ての映画リスト返却'
    }

    @Get('/:id')
    getOne(@Param('id') id:string):string{
        return `IDの${id}の映画を返却`
    }

    @Post()
    create():string{
        return '新しい映画を追加' 
    }

    @Delete('/:id')
    remove(@Param('id') id:string):string{
        return `IDの${id}の映画を削除`
    }

    @Put('/:id')
    update(@Param('id') id:string){
        return `IDの${id}の映画を修正`
    }
}
