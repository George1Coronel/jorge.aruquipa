import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateRawDocumentTexts1749081600000
  implements MigrationInterface
{
  name = 'CreateRawDocumentTexts1749081600000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    const schema = process.env.DATABASE_SCHEMA ?? 'public';
    const qualified = `"${schema}"`;

    await queryRunner.query(`
      CREATE TABLE ${qualified}."raw_document_texts" (
        "id" SERIAL PRIMARY KEY,
        "file_name" text NOT NULL,
        "s3_key" text NOT NULL,
        "extracted_text" text NOT NULL,
        "line_count" integer NOT NULL,
        "created_at" timestamp NOT NULL DEFAULT now()
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const schema = process.env.DATABASE_SCHEMA ?? 'public';
    const qualified = `"${schema}"`;

    await queryRunner.query(
      `DROP TABLE IF EXISTS ${qualified}."raw_document_texts"`,
    );
  }
}
