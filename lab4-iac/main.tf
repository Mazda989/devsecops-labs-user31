data "azurerm_resource_group" "lab" {
  name = "rg-devsecops-${var.student_id}"
}

resource "azurerm_network_security_group" "lab" {
  name                = "nsg-iac-${var.student_id}"
  location            = var.location
  resource_group_name = data.azurerm_resource_group.lab.name
}

resource "azurerm_network_security_rule" "ssh_admin" {
  name                        = "Allow-SSH-Admin"
  priority                    = 100
  direction                   = "Inbound"
  access                      = "Allow"
  protocol                    = "Tcp"
  source_port_range           = "*"
  destination_port_range      = "22"
  source_address_prefix       = "203.0.113.10/32"
  destination_address_prefix  = "*"
  network_security_group_name = azurerm_network_security_group.lab.name
  resource_group_name         = data.azurerm_resource_group.lab.name
}

resource "azurerm_storage_account" "lab" {
  name                            = "stiac${var.student_id}"
  resource_group_name             = data.azurerm_resource_group.lab.name
  location                        = var.location
  account_tier                    = "Standard"
  account_replication_type        = "LRS"
  allow_nested_items_to_be_public = false
  public_network_access_enabled = false
  min_tls_version = "TLS1_2"
}
