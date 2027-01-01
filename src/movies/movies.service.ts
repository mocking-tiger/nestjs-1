import { Injectable, NotFoundException } from '@nestjs/common';
import { Movie } from './entities/movie.entity.js';

@Injectable()
export class MoviesService {
    private movies:Movie[] = [];

    getAll():Movie[]{
        return this.movies
    }

    getOne(id:string):Movie{
        const movie = this.movies.find(m=>m.id===+id)
        if(!movie)throw new NotFoundException(`IDの${id}の映画を見つけませんでした`)
        return movie
    }

    deleteOne(id:string){
        this.getOne(id)
        this.movies = this.movies.filter(m=>m.id!==+id)
    }

    create(newMovie:Movie):Movie[]{
        this.movies.push({
            ...newMovie,
            id:this.movies.length+1
        })
        return this.movies
    }

    update(id:string, updateMovie:any){
        const movie = this.getOne(id)
        this.deleteOne(id)
        this.movies.push({...movie, ...updateMovie})
        return this.movies
    }


}
