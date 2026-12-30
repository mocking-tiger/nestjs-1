import { Body, Controller, Delete, Get, Param, Post, Put, Query, } from '@nestjs/common';

@Controller('movies')
export class MoviesController {
    
    @Get()
    getAll():string{
        return '全ての映画リスト返却'
    }
    
    @Get('search')
    search(@Query('year') year:string){
        return `${year}年作の映画を検索中`
    }

    @Get(':id')
    getOne(@Param('id') id:string):string{
        return `IDの${id}の映画を返却`
    }

    @Post()
    create(@Body() newMovie:any):string{
        return newMovie
    }

    @Delete(':id')
    remove(@Param('id') id:string):string{
        return `IDの${id}の映画を削除`
    }

    @Put(':id')
    update(@Param('id') id:string, @Body() updateMovie:any){
        return {
            updatedMovie:id,
            ...updateMovie
        }
    }

}
