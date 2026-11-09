import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';
export const crmState = sqliteTable('crm_state', { id: text('id').primaryKey(), payload: text('payload').notNull(), revision: integer('revision').notNull().default(1) });
export const applications = sqliteTable('applications', {
 id:text('id').primaryKey(), name:text('name').notNull(), phone:text('phone').notNull(), city:text('city').notNull(), education:text('education').notNull(), country:text('country').notNull(), product:text('product').notNull(), specialty:text('specialty').notNull(), year:text('year').notNull(), comment:text('comment').notNull(), createdAt:text('created_at').notNull(), status:text('status').notNull().default('new'), studentId:text('student_id'), consentAt:text('consent_at').notNull()
});
