variable "aws_region" {
  description = "The AWS region to deploy to"
  default     = "us-west-2"
}

variable "cluster_name" {
  description = "The name of the EKS cluster"
  default     = "enterprise-cluster"
}

variable "node_instance_type" {
  description = "The EC2 instance type for the nodes"
  default     = "t3.medium"
}
