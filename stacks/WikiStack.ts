import { Stack, StackProps } from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { SoftwareType } from '@amzn/pipelines';

export interface WikiStackProps extends StackProps {
  stage: string;
  region: string;
  terminationProtection: boolean;
  wikiRoot: string;
  softwareType?: SoftwareType;
}

export class WikiStack extends Stack {
  constructor(scope: Construct, id: string, props: WikiStackProps) {
    super(scope, id, props);

    const wikiDirectory = 'wiki';
    
    try {
      const { WikiPageManager } = require('@amzn/wiki-cdk-constructs');
      
      const documentFiles = WikiPageManager.collectDocumentFiles(wikiDirectory, ['.md', '.xwiki']);

      for (const documentFile of documentFiles) {
        WikiPageManager.createWikiPageForFile(this, documentFile, wikiDirectory, props);
      }
      
      WikiPageManager.prettyPrintHierarchy();
      
      console.log(`✅ Wiki stack criado: https://w.amazon.com/bin/view/${props.wikiRoot}/`);
      
    } catch (error) {
      console.log('📝 @amzn/wiki-cdk-constructs não disponível em desenvolvimento local');
      console.log(`📋 Wiki configurado para: ${props.wikiRoot}`);
      console.log(`📁 Diretório wiki: ${wikiDirectory}`);
      console.log(`🔗 URL alvo: https://w.amazon.com/bin/view/${props.wikiRoot}/`);
    }
  }
}
