package policies.s3_cmk_test

import data.policies.s3_cmk

test_deny_unencrypted if {
  result := s3_cmk.deny with input as {
    "resource_type": "aws_s3_bucket",
    "resource_id": "example-unencrypted",
    "encryption": {},
  }
  count(result) == 1
}

test_allow_cmk if {
  result := s3_cmk.deny with input as {
    "resource_type": "aws_s3_bucket",
    "resource_id": "example-cmk",
    "encryption": {
      "sse_algorithm": "aws:kms",
      "kms_key_id": "arn:aws:kms:us-east-1:123456789012:key/abcd",
    },
  }
  count(result) == 0
}

test_deny_aes256_only if {
  result := s3_cmk.deny with input as {
    "resource_type": "aws_s3_bucket",
    "resource_id": "example-aes",
    "encryption": {"sse_algorithm": "AES256"},
  }
  count(result) == 1
}
