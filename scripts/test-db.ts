import { db } from '../db';
import { users } from '../db/schema';

async function main() {
    try {
        console.log('Testing database connection...');
        const result = await db.select().from(users).limit(1);
        console.log('Connection successful!');
        console.log('Result:', result);
    } catch (error) {
        console.error('Connection failed:', error);
    } finally {
        process.exit(0);
    }
}

main();
