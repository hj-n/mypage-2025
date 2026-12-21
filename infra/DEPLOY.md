# Deploy www.hyeonjeon.com

The workflow publishes the React build to the root of an existing S3 bucket and invalidates the CloudFront distribution serving the site. It assumes both resources belong to the same AWS account and that the origin uses the bucket root. Check the CloudFront origin and bucket region before enabling it. An origin path or customer-managed KMS key requires additional configuration.

## One-time setup

1. In [CloudFront](https://console.aws.amazon.com/cloudfront/v4/home#/distributions), find the distribution for www.hyeonjeon.com. Note its ID and the S3 origin bucket name. Check the bucket's region in S3.
2. In [IAM identity providers](https://console.aws.amazon.com/iam/home#/identity_providers), check for `token.actions.githubusercontent.com`. If present, verify its audience includes `sts.amazonaws.com`.
3. Open [CloudFormation](https://console.aws.amazon.com/cloudformation/home), select Seoul (ap-northeast-2) and create a standard stack with **Upload a template file**. Upload `deploy-role.yml` from this folder. Name the stack `mypage-github-deploy`. Verify the prefilled bucket `www.hyeonjeon.com` and distribution `E2AJMH7KYOQ1LA` against the console. Choose **yes** for CreateGitHubProvider only if the provider is absent. Review and acknowledge the IAM resources, then create the stack. The template retains a newly created provider if the stack is deleted.
4. Copy the stack output `RoleArn` to `AWS_ROLE_ARN` in [GitHub repository variables](https://github.com/hj-n/mypage-2025/settings/variables/actions) using **New repository variable**.

Only AWS_ROLE_ARN is required. The remaining variables override the defaults if the deployment target changes.

| Stack output | GitHub variable |
| --- | --- |
| RoleArn | AWS_ROLE_ARN |
| Region | AWS_REGION |
| Bucket | S3_BUCKET |
| CloudFrontId | CLOUDFRONT_DISTRIBUTION_ID |

The workflow defaults to the current public GA4 ID. Set `REACT_APP_GA_MEASUREMENT_ID` to override it. No AWS access keys are needed. The IAM role trusts the master branch of hj-n/mypage-2025. Restrict write access to master and review workflow changes. The role can list this bucket, overwrite objects, abort multipart uploads and create or check invalidations on this distribution.

## Publish and recover

Pushing the workflow to master triggers the first live deployment. Every subsequent push to master also publishes. To deploy the current master again, open [Deploy homepage](https://github.com/hj-n/mypage-2025/actions/workflows/deploy.yml), choose **Run workflow** and select master.

Check the run through the CloudFront wait step, then verify the homepage and /publications. The workflow uploads assets first, serves the same HTML at /publications for direct visits, and uploads index.html last. It never deletes outdated files. Files at matching keys are overwritten, so preserve any manually managed files at those keys before the first deployment.

If invalidation fails, S3 may already contain the new build. Check the invalidation ID in the log before retrying. To roll back tracked content, revert the affected change on master and push. A rebuild creates a new build timestamp. S3 versioning can help recover overwritten manual files.
