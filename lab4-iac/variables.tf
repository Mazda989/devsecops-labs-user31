variable "student_id" {
  description = "Student ID เช่น user07 (ส่วนหน้า @ ของบัญชี)"
  type        = string
}

variable "location" {
  description = "Region ของ Lab"
  type        = string
  default     = "eastus"
}
