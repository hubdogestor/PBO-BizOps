import * as cdk from 'aws-cdk-lib';
import { WikiStack } from './stacks/WikiStack';
import { DeploymentPipeline, Platform, SoftwareType } from '@amzn/pipelines';

const app = new cdk.App();

// Configuração
const betaAccount = '361907858585';
const region = 'us-west-2';
const stage = 'beta';

// Pipeline de deployment
const pipeline = new DeploymentPipeline(app, 'Pipeline', {
  account: betaAccount,
  pipelineName: 'PBOBizOpsWiki',
  versionSet: 'PBOBizOpsWiki/mainline',
  versionSetPlatform: Platform.AL2_X86_64,
  trackingVersionSet: 'live',
  bindleGuid: 'amzn1.bindle.resource.wxah2i2abywcolc3sk6a',
  description: 'Pipeline para deployment da wiki PBO-BizOps',
  pipelineId: 9127670,
  selfMutate: true
});

// Stage beta
const betaStage = pipeline.addStage('beta', {
  isProd: false
});

const betaDeploymentGroup = betaStage.addDeploymentGroup({
  name: 'betaApplication'
});

// WikiStack
const betaWikiStack = new WikiStack(app, `WikiStack-${stage}-${region}`, {
  env: pipeline.deploymentEnvironmentFor(betaAccount, region),
  softwareType: SoftwareType.INFRASTRUCTURE,
  stage: stage,
  region: region,
  terminationProtection: true,
  wikiRoot: 'PBO-BizOps'
});

betaDeploymentGroup.addStacks(betaWikiStack);

// Tags
cdk.Tags.of(betaWikiStack).add('Project', 'PBO-BizOps');
cdk.Tags.of(betaWikiStack).add('Stage', stage);
