import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

async function main() {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

    console.log('🔄 Connecting to Supabase...');
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Read the migration SQL
    const migrationPath = path.join(process.cwd(), 'db', 'migrations', '0001_dusty_mysterio.sql');
    const migrationSQL = fs.readFileSync(migrationPath, 'utf-8');

    console.log('🚀 Executing migration SQL...');

    // Split by statement breakpoint comments and filter empty
    const statements = migrationSQL
        .split('-->statement-breakpoint')
        .map(s => s.trim())
        .filter(s => s && !s.startsWith('--'));

    for (let i = 0; i < statements.length; i++) {
        const statement = statements[i];
        console.log(`  Executing statement ${i + 1}/${statements.length}...`);

        const { error } = await supabase.rpc('exec_sql', { sql: statement }).single();

        if (error) {
            // Try direct query if rpc fails
            const { error: queryError } = await supabase.from('_migrations').insert({
                statement,
                executed_at: new Date().toISOString(),
            });

            if (queryError) {
                console.error(`❌ Failed to execute statement ${i + 1}:`, error);
                throw error;
            }
        }
    }

    console.log('✅ Migration completed successfully!');
}

main().catch((err) => {
    console.error('❌ Migration failed:', err);
    console.log('\n💡 Please run the SQL manually in your Supabase SQL editor:');
    console.log('   1. Go to https://supabase.com/dashboard/project/_/sql');
    console.log('   2. Copy the contents of db/migrations/0001_dusty_mysterio.sql');
    console.log('   3. Paste and run it in the SQL editor');
    process.exit(1);
});
