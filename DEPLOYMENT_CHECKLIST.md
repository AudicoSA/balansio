# Deployment Checklist for Balansio Updates

## Pre-Deployment Tasks

### 1. Database Setup
- [ ] PostgreSQL database is provisioned
- [ ] `DATABASE_URL` is configured in environment
- [ ] Run `npx prisma generate`
- [ ] Run `npx prisma db push` or execute migration SQL
- [ ] Verify `Lead` table exists in database
- [ ] Test database connection

### 2. Environment Variables
- [ ] `DATABASE_URL` - PostgreSQL connection string
- [ ] `TWILIO_ACCOUNT_SID` - Twilio Account SID
- [ ] `TWILIO_AUTH_TOKEN` - Twilio Auth Token
- [ ] `TWILIO_WHATSAPP_NUMBER` - Twilio WhatsApp number (format: +14155238886)
- [ ] `STEVE_WHATSAPP_NUMBER` - Steve's WhatsApp (format: +27XXXXXXXXX)

### 3. Image Assets
- [ ] `/public/testimonial1.jpg` exists
- [ ] `/public/testimonial2.jpg` exists
- [ ] `/public/testimonial3.jpg` exists
- [ ] `/public/balansio_logo.png` exists
- [ ] Images are optimized for web

### 4. Twilio WhatsApp Setup
- [ ] Twilio account is active
- [ ] WhatsApp Sandbox is configured (for testing)
- [ ] Production WhatsApp number applied for (if going live)
- [ ] Steve's number is registered in WhatsApp Sandbox (for testing)
- [ ] Test message sent successfully

### 5. Code Review
- [ ] All TypeScript files compile without errors
- [ ] No console errors in browser
- [ ] All imports are correct
- [ ] API routes are accessible
- [ ] Form validation works

### 6. Testing Checklist

#### Pricing Section
- [ ] Monthly/Annual toggle works
- [ ] Annual pricing shows correct savings
- [ ] Gradient border appears on Professional plan
- [ ] Comparison table displays correctly
- [ ] "Start Free Trial" buttons scroll to contact form
- [ ] Responsive on mobile/tablet/desktop

#### Testimonials Section
- [ ] Carousel navigation works (arrows)
- [ ] Touch/swipe works on mobile
- [ ] All testimonial images load
- [ ] Video testimonial card displays
- [ ] Star ratings show correctly
- [ ] Responsive layout (1/2/3 columns)

#### ROI Calculator Section
- [ ] Slider moves smoothly
- [ ] Calculations update in real-time
- [ ] Time saved calculation is correct
- [ ] VAT recovered calculation is correct
- [ ] Cost comparison is accurate
- [ ] "Start Saving Today" button works
- [ ] Responsive design

#### FAQ Section
- [ ] All 10 questions display
- [ ] Accordion opens/closes smoothly
- [ ] Only one item open at a time (if configured)
- [ ] Text is readable and formatted
- [ ] "Contact Us" button works
- [ ] Mobile-friendly

#### Contact Form
- [ ] Form fields accept input
- [ ] Required field validation works
- [ ] Email validation works
- [ ] Form submits successfully
- [ ] Lead is saved to database
- [ ] WhatsApp notification is sent
- [ ] Success message displays
- [ ] Error handling works
- [ ] Form resets after submission

#### Footer
- [ ] All links are clickable
- [ ] WhatsApp link works
- [ ] Social media links work (or show placeholders)
- [ ] Email link opens mail client
- [ ] Scroll-to-section buttons work
- [ ] Logo displays correctly
- [ ] Responsive layout (stacks on mobile)
- [ ] Copyright year is current

### 7. API Endpoints Testing

Test with curl or Postman:

```bash
# Test lead creation
curl -X POST http://localhost:3000/api/leads \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "+27123456789",
    "company": "Test Co",
    "transactions": "100-250",
    "message": "Test message"
  }'

# Expected response: {"success":true,"leadId":"..."}
```

Check database:
```sql
SELECT * FROM "Lead" ORDER BY "createdAt" DESC LIMIT 1;
```

### 8. Performance Checks
- [ ] Images are properly optimized
- [ ] No unnecessary re-renders
- [ ] Carousel performs smoothly
- [ ] Slider is responsive
- [ ] API responses are fast (<1s)
- [ ] No memory leaks

### 9. Accessibility
- [ ] All images have alt text
- [ ] Form labels are associated with inputs
- [ ] Buttons have aria-labels where needed
- [ ] Keyboard navigation works
- [ ] Focus states are visible
- [ ] Color contrast meets WCAG standards

### 10. SEO & Meta
- [ ] Page title is set
- [ ] Meta description is set
- [ ] Open Graph tags configured
- [ ] Structured data for pricing
- [ ] Canonical URL set

## Deployment Steps

### 1. Build Production
```bash
npm run build
```
- [ ] Build completes without errors
- [ ] No TypeScript errors
- [ ] No build warnings

### 2. Test Production Build Locally
```bash
npm run start
```
- [ ] Server starts successfully
- [ ] All pages load
- [ ] Form submission works
- [ ] API endpoints work

### 3. Deploy to Production
- [ ] Code pushed to main branch
- [ ] CI/CD pipeline passes
- [ ] Environment variables configured in production
- [ ] Database connection verified
- [ ] Application deployed successfully

### 4. Post-Deployment Verification
- [ ] Homepage loads correctly
- [ ] All sections visible
- [ ] Form submission works in production
- [ ] Database receives leads
- [ ] WhatsApp notifications send
- [ ] No console errors
- [ ] Performance is acceptable
- [ ] Mobile experience is good

## Rollback Plan

If issues occur:

1. **Database Issues**
   - Revert to previous schema version
   - Run: `git checkout HEAD~1 prisma/schema.prisma`
   - Run: `npx prisma db push`

2. **API Issues**
   - Check environment variables
   - Verify Twilio credentials
   - Check database connection
   - Review server logs

3. **Full Rollback**
   - Revert to previous Git commit
   - Redeploy previous version
   - Run: `git revert HEAD`
   - Push and redeploy

## Support Contacts

- **Developer**: [Your contact]
- **Database Admin**: [Contact]
- **Twilio Support**: https://support.twilio.com
- **Hosting Support**: [Your host support]

## Monitoring

After deployment, monitor:
- [ ] Server logs for errors
- [ ] Database for new leads
- [ ] WhatsApp delivery reports
- [ ] User feedback
- [ ] Performance metrics
- [ ] Error rates

## Success Criteria

✅ All sections display correctly
✅ Form submissions save to database
✅ WhatsApp notifications send successfully
✅ No console errors
✅ Page loads in <3 seconds
✅ Mobile experience is smooth
✅ All links work
✅ No accessibility issues

---

**Date Deployed**: _____________
**Deployed By**: _____________
**Version**: _____________
**Status**: ☐ Success ☐ Issues ☐ Rolled Back
