-- Preserve the existing schedule, authorization and pending-job filter.
select cron.alter_job(
  job_id := jobid,
  command := replace(
    command,
    'https://shashankportfolio-jet.vercel.app/api/internal/whatsapp-retries',
    'https://shashankshindeportfolio.vercel.app/api/internal/whatsapp-retries'
  )
)
from cron.job
where jobname = 'portfolio-enquiry-whatsapp-retry'
  and command like '%https://shashankportfolio-jet.vercel.app/api/internal/whatsapp-retries%';
