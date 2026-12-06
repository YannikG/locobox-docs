import Admonition from '@theme/Admonition';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';

/**
 * Gemeinsamer Hinweis zu Plan und Nutzungsgrenzen (Paywall/Limits in der App).
 * In Markdown/MDX: `import LimitsPlanNote from '@site/src/components/LimitsPlanNote';` dann `<LimitsPlanNote />`.
 */
export default function LimitsPlanNote() {
  return (
    <Admonition
      type="note"
      title={translate({id: 'limitsPlanNote.title', message: 'Limits und Plan'})}>
      <Translate
        id="limitsPlanNote.body"
        values={{
          limits: (
            <strong>
              <Translate id="limitsPlanNote.limits">Nutzungsgrenzen</Translate>
            </strong>
          ),
          rules: (
            <strong>
              <Translate id="limitsPlanNote.rules">Regeln des jeweiligen Plans</Translate>
            </strong>
          ),
          link: (
            <Link to="/docs/einstellungen/nutzung">
              <Translate id="limitsPlanNote.link">Nutzung</Translate>
            </Link>
          ),
        }}>
        {'Für diese Funktion können {limits} oder {rules} gelten. Einzelheiten dazu unter {link}.'}
      </Translate>
    </Admonition>
  );
}
