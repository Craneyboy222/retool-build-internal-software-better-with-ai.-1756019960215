provider "aws" {
  region = "us-west-2"
}

resource "aws_s3_bucket" "terraform_state" {
  bucket = "enterprise-app-terraform-state"
  acl    = "private"
}

resource "aws_eks_cluster" "enterprise_eks" {
  name     = "enterprise-cluster"
  role_arn = aws_iam_role.eks_role.arn

  vpc_config {
    subnet_ids = [aws_subnet.public1.id, aws_subnet.public2.id]
  }
}
