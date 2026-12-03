package policies.s3_cmk

import future.keywords.if
import future.keywords.in

# Deny buckets that are not encrypted with a customer managed KMS key.
deny[msg] if {
  input.resource_type == "aws_s3_bucket"
  not cmk_encrypted(input)
  msg := sprintf("bucket %s must use SSE-KMS with a CMK", [input.resource_id])
}

cmk_encrypted(bucket) if {
  bucket.encryption.sse_algorithm == "aws:kms"
  startswith(bucket.encryption.kms_key_id, "arn:aws:kms:")
}
