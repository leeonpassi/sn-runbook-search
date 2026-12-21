import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '1698e1c6341242e09553d2bec57d2dee'
                    }
                    dispatch: {
                        table: 'sys_script'
                        id: 'cf17de8b7fb64ecf89af0f8d8857c652'
                    }
                    gateway: {
                        table: 'sys_rest_message'
                        id: '84d69c60651041c6a25dde752ffb3d1f'
                    }
                    initialize: {
                        table: 'sys_script'
                        id: '860ca6ed6f114332b2a693d2104ef7b9'
                    }
                    list: {
                        table: 'sys_app_module'
                        id: '02a773c514ee4545927ce4e4fe7e8b34'
                    }
                    menu: {
                        table: 'sys_app_application'
                        id: 'd3f4ac8ad1e549feb4afdc9784434d22'
                    }
                    'no-delete': {
                        table: 'sys_security_acl'
                        id: '36e8014ddad84c4dbc7e182ac1f5ff8a'
                    }
                    'no-edit': {
                        table: 'sys_security_acl'
                        id: '0179a8a6c43a4e48a5b226e3aeb85e35'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: 'ef34d7991df24f4f9e7f1beea8da5718'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '1ec8fffba3f845d18c19e30e72a3ebb4'
                    }
                    src_server_dispatch_server_js: {
                        table: 'sys_module'
                        id: 'd75a5111a61a4fdb9afe4c016bf4e8df'
                    }
                    submit: {
                        table: 'sys_security_acl'
                        id: '4b31eb63030f411a92953ede3cf90669'
                    }
                }
                composite: [
                    {
                        table: 'sys_security_acl_role'
                        id: '09b7b8ef92e04e92ba8bd1b06e9a7b34'
                        key: {
                            sys_security_acl: 'ef34d7991df24f4f9e7f1beea8da5718'
                            sys_user_role: {
                                id: '72817ad8a46e4332b342704af137e408'
                                key: {
                                    name: 'x_lab_runbook.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '17c06ea4407840e0872587a8155f9d0a'
                        key: {
                            name: 'x_lab_runbook_request'
                            element: 'outcome'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '1a02aee829cc40a8a35f0dd82ebd8e40'
                        key: {
                            name: 'x_lab_runbook_request'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3ca21272201b4218a7eb382524bc14b3'
                        key: {
                            name: 'x_lab_runbook_request'
                            element: 'stage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4a506ece9737418f99fb18d4cfae192a'
                        key: {
                            name: 'x_lab_runbook_request'
                            element: 'question'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '72817ad8a46e4332b342704af137e408'
                        key: {
                            name: 'x_lab_runbook.requester'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '80cc357a16304983b841e1a0a7e47cb3'
                        key: {
                            name: 'x_lab_runbook_request'
                            element: 'firmware'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '863af7c3ae8f407a97d6a8fafe5e40f1'
                        key: {
                            name: 'x_lab_runbook_request'
                            element: 'question'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '88c47a0dbda14a9bb03baa240360bd42'
                        key: {
                            name: 'x_lab_runbook_request'
                            element: 'trace_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9b62eb6880504747adebe89f11859cf4'
                        key: {
                            name: 'x_lab_runbook_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a4dda2426b494ddba5d14d866d361a59'
                        key: {
                            name: 'x_lab_runbook_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'aa231d54b8734957933910b6e5e2073b'
                        key: {
                            name: 'x_lab_runbook_request'
                            element: 'trace_id'
                        }
                    },
                    {
                        table: 'sys_rest_message_fn'
                        id: 'c54c1d98157841b1860396c061037048'
                        key: {
                            rest_message: '84d69c60651041c6a25dde752ffb3d1f'
                            function_name: 'submit'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cc1cc3a3b21141398852fe22b09c5c45'
                        key: {
                            sys_security_acl: '4b31eb63030f411a92953ede3cf90669'
                            sys_user_role: {
                                id: '72817ad8a46e4332b342704af137e408'
                                key: {
                                    name: 'x_lab_runbook.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cca2e9e1b43c42f491c225221a002c37'
                        key: {
                            name: 'x_lab_runbook_request'
                            element: 'stage'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'e2447c36913b44eba01d14efe20503d0'
                        key: {
                            name: 'x_lab_runbook_request'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e57da9e7666d401cb866ff096c1bdf75'
                        key: {
                            name: 'x_lab_runbook_request'
                            element: 'firmware'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fb76a4faa3a04bb28dda6543fd6c4173'
                        key: {
                            name: 'x_lab_runbook_request'
                            element: 'outcome'
                            language: 'en'
                        }
                    },
                ]
            }
        }
    }
}
