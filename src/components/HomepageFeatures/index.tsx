import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import Translate, {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  imageSrc: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: translate({id: 'homepage.feature1.title', message: 'Einfach nutzen'}),
    imageSrc: require('@site/static/img/no-download.webp').default,
    description: (
      <Translate id="homepage.feature1.description">
        Locobox läuft direkt im Browser und ist ohne Installation nutzbar. Sammlungsbestände lassen sich rasch erfassen und verwalten.
      </Translate>
    ),
  },
  {
    title: translate({id: 'homepage.feature2.title', message: 'Fokus auf die Sammlung'}),
    imageSrc: require('@site/static/img/overview.webp').default,
    description: (
      <Translate id="homepage.feature2.description">
        Globale Suche, Zug-Builder und CSV-Import ermöglichen ein effizientes Arbeiten mit dem gesamten Bestand.
      </Translate>
    ),
  },
  {
    title: translate({id: 'homepage.feature3.title', message: 'Modern und mobil'}),
    imageSrc: require('@site/static/img/mobile.webp').default,
    description: (
      <Translate id="homepage.feature3.description">
        Die Benutzeroberfläche ist für Mobilgeräte optimiert und funktioniert auf Desktop und Smartphone gleichermassen verlässlich.
      </Translate>
    ),
  },
];

function Feature({title, imageSrc, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <img
          src={imageSrc}
          alt={title}
          width={200}
          height={200}
          className={styles.featureImage}
        />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h2" className={styles.featureTitle}>
          {title}
        </Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
