import { CartEntity } from 'src/cart/entities/cart.entity';
import { UserRoles } from 'src/common/Enums/user-roles.enum';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToOne,
  PrimaryGeneratedColumn,
  Timestamp,
  UpdateDateColumn,
} from 'typeorm';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @Column({
    type: 'enum',
    enum: UserRoles,
    default: UserRoles.User,
  })
  role!: UserRoles;

  @Column()
  isEmailVerified!: boolean;

  @Column({ type: 'varchar', nullable: true })
  emailOtp!: string | null;

  @Column({ type: 'bigint', nullable: true })
  otpExpiry!: number | null;

  @CreateDateColumn()
  createdAt!: Timestamp;

  @UpdateDateColumn()
  updatedAt!: Timestamp;

  @Column({ type: 'varchar', nullable: true })
  passwordResetToken!: string | null;

  @Column({ type: 'timestamp', nullable: true })
  passwordResetExpires!: Date | null;

  @OneToOne(() => CartEntity, (cart) => cart.user)
  cart!: CartEntity;
}
