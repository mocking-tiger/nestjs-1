import { Body, Controller, Delete, Get, Param, Post, Put, Query, } from '@nestjs/common';
import { MoviesService } from './movies.service.js';
import { Movie } from './entities/movie.entity.js';

@Controller('movies')
export class MoviesController {
    constructor(private readonly movieService: MoviesService){}
    
    @Get()
    getAll():Movie[]{
        return this.movieService.getAll()
    }
    
    // @Get('search')
    // search(@Query('year') year:string){
    //     return `${year}年作の映画を検索中`
    // }

    @Get(':id')
    getOne(@Param('id') id:string):Movie{
        return this.movieService.getOne(id)
    }

    @Post()
    create(@Body() newMovie:Movie):Movie[]{
        return this.movieService.create(newMovie)
    }

    @Delete(':id')
    delete(@Param('id') id:string):boolean{
        return this.movieService.deleteOne(id)
    }

    @Put(':id')
    update(@Param('id') id:string, @Body() updateMovie:any){
        return {
            updatedMovie:id,
            ...updateMovie
        }
    }

}
