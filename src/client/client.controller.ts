import { Controller, Post } from '@nestjs/common';

@Controller('client')
export class ClientController {
    // pedir cafe
    @Post()
    askForCoffe(){
        return 'Se solicita un cafe'
    }
}
