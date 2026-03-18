import { ValidationPipe } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import morgan from 'morgan'
import { AppModule } from './app.module'
import { GlobalHttpExceptionFilter } from './common/filters/http-exception.filter'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  app.enableCors()
  app.use(morgan('dev'))
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  )
  app.useGlobalFilters(new GlobalHttpExceptionFilter())

  const port = process.env.PORT || 3000
  await app.listen(port)
}

bootstrap()
