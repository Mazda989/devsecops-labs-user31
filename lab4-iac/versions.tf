terraform {
  required_version = ">= 1.10"

  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 5.0"
    }
  }

  backend "azurerm" {
    storage_account_name = "stdevsecopstfstate"
    container_name       = "tfstate-user31"
    key                  = "lab4.tfstate"
    use_azuread_auth     = true
  }
}
