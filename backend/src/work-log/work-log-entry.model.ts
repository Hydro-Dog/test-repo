import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';

import { WorkTypeModel } from '../work-types/work-type.model';

@Table({
  tableName: 'work_log_entries',
  underscored: true,
  timestamps: true,
})
export class WorkLogEntryModel extends Model {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
    field: 'id',
  })
  id!: number;

  @Column({
    type: DataType.DATEONLY,
    allowNull: false,
    field: 'work_date',
  })
  workDate!: string;

  @ForeignKey(() => WorkTypeModel)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: 'work_type_id',
  })
  workTypeId!: number;

  @Column({
    type: DataType.DOUBLE,
    allowNull: false,
    field: 'volume_amount',
  })
  volumeAmount!: number;

  @Column({
    type: DataType.STRING(20),
    allowNull: false,
    field: 'volume_unit',
  })
  volumeUnit!: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
    field: 'performer_name',
  })
  performerName!: string;

  @BelongsTo(() => WorkTypeModel, {
    foreignKey: 'workTypeId',
    targetKey: 'id',
    as: 'workType',
  })
  workType?: WorkTypeModel;

  @Column({
    type: DataType.DATE,
    allowNull: false,
    field: 'created_at',
  })
  createdAt!: Date;

  @Column({
    type: DataType.DATE,
    allowNull: false,
    field: 'updated_at',
  })
  updatedAt!: Date;
}
