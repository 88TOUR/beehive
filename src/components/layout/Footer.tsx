import Container from '@/components/ui/Container';
import { footer } from '@/content/site';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-yellow-200 bg-white py-12 text-sm text-gray-600">
      <Container>
        <div className="space-y-3 leading-relaxed">
          <div className="text-gray-800 font-bold mb-6">{footer.company}</div>

          <p>{footer.address}</p>

          <p>
            CEO: {footer.ceo} · Phone: {footer.phone}
          </p>

          <p>
            Business License: {footer.bizNo} · Mail Order License: {footer.mailOrderNo}
          </p>

          <p>
            Email:{' '}
            <a href={`mailto:${footer.email}`} className="underline underline-offset-4">
              {footer.email}
            </a>
          </p>

          <p className="pt-4 text-xs text-gray-400">{footer.disclaimer}</p>
          <p className="pt-2 text-xs text-gray-400 font-medium">{footer.copyright}</p>
        </div>
      </Container>
    </footer>
  );
}