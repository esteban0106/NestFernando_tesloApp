import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from 'src/products/entities';
import { ProductsService } from 'src/products/products.service';
import { initialData } from './data/data-init';
import { User } from 'src/auth/entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SeedService {

  constructor(
    private readonly productsService: ProductsService,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>
  ) { }


  async runSeed() {
    await this.deleteTables()
    console.log("PRODUCTOS ELIMINADOS")
    const adminUser = await this.insertUsers()
    console.log("USUARIOS INSERTADOS, REGRESO ADMIN USER")
    await this.insertNewProducts(adminUser)
    return 'SEED EXECUTE OK';
  }

  private async deleteTables() {
    await this.productsService.deleteAllProducts();
    const queryBuilder = this.userRepository.createQueryBuilder();
    await queryBuilder
      .delete()
      .where({})
      .execute()
  }

  private async insertUsers() {
    const seedUsers = initialData.users;
    const users: User[] = [];
    seedUsers.forEach(user => {
      users.push(this.userRepository.create(user))
    });
    const dbUsers = await this.userRepository.save(seedUsers)
    return dbUsers[0]
  }

  private async insertNewProducts(user: User) {
    console.log("🚀 ~ SeedService ~ insertNewProducts ~ user:", user)

    console.log("INICIO DE INSERT NEW PRODUCTS")

    // const products = initialData.products;
    const products = initialData.products.filter((p) => p !== undefined);


    await Promise.all(
      products.map(product => this.productsService.create(product, user))
    );

    return true
  }

}
