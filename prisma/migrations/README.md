# Database Migrations

## Setup Instructions

### Option 1: Using Prisma (Recommended)

Run the following command to sync your database with the Prisma schema:

```bash
npx prisma db push
```

This will automatically create the `Lead` table along with all other tables defined in the schema.

### Option 2: Manual SQL Execution

If you prefer to run the SQL directly:

1. Connect to your PostgreSQL database
2. Run the SQL script in `add_leads_table.sql`

```bash
psql -U your_username -d balansio -f prisma/migrations/add_leads_table.sql
```

## Lead Table Schema

The `Lead` table stores contact form submissions with the following fields:

- `id` - Unique identifier (CUID)
- `name` - Full name (required)
- `email` - Email address (required)
- `phone` - Phone number (optional)
- `company` - Company name (optional)
- `transactions` - Monthly transaction volume (required)
- `message` - Additional message (optional)
- `status` - Lead status: new, contacted, converted, closed (default: new)
- `notified` - Whether Steve was notified via WhatsApp (default: false)
- `createdAt` - Timestamp of creation
- `updatedAt` - Timestamp of last update

## Environment Variables Required

Make sure the following environment variables are set in your `.env.local` file:

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/balansio

# Twilio WhatsApp
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_WHATSAPP_NUMBER=+14155238886
STEVE_WHATSAPP_NUMBER=+27XXXXXXXXX
```

## Testing the Integration

After setting up:

1. Start the development server: `npm run dev`
2. Navigate to the contact form on the homepage
3. Fill out and submit the form
4. Check your database to verify the lead was created
5. Steve should receive a WhatsApp notification (if Twilio is configured)
