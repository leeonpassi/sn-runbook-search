import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    api: {
                        table: 'sys_ws_definition'
                        id: 'cba833aa0b0944a49c3d49d7d7d06845'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'c74cd76c005c4b058480a89d946375f8'
                    }
                    'deny-create': {
                        table: 'sys_security_acl'
                        id: '21af5df4bc7447a697cd617f0dafc0ae'
                    }
                    'deny-delete': {
                        table: 'sys_security_acl'
                        id: 'dbb9ecafda8847239955495e45754dec'
                    }
                    'deny-write': {
                        table: 'sys_security_acl'
                        id: '224653cf24d441f6ad655aebd9788ab5'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: 'abb911bea9994b349033269fffc3e091'
                    }
                    nav: {
                        table: 'sys_app_application'
                        id: 'de47ed0ca98f450f921f15aba9273f28'
                    }
                    open: {
                        table: 'sys_app_module'
                        id: '3a4f617a22d848c48fdfbcc27f5606ca'
                    }
                    operate: {
                        table: 'sys_ws_operation'
                        id: '8567f46832384fab970a7cf116db0bf9'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: '3616e3116a19451f8f24e5adc71054b7'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'b7dccc6eb9844b0d9422efb422a18236'
                    }
                    page: {
                        table: 'sys_security_acl'
                        id: '5e3e6da064754658ba6794bb48b9ecee'
                    }
                    src_server_operate_js: {
                        table: 'sys_module'
                        id: 'b1fe5bf19d324ff995406142cfad2eaf'
                    }
                }
                composite: [
                    {
                        table: 'sys_db_object'
                        id: '0e09cc6fea8344bd98d467796e44301e'
                        key: {
                            name: 'x_snc_wf_runbook_case'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0ead326056ce45ada62addf11daec2d1'
                        key: {
                            name: 'x_snc_wf_runbook_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '29cbe81d728946bb98e643662979f8ba'
                        key: {
                            endpoint: 'x_snc_wf_runbook_live.do'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2d381279f6884a6daf6b00ab469275d4'
                        key: {
                            name: 'x_snc_wf_runbook_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '328c87363f354202bc7bf0cf02a65315'
                        key: {
                            application_file: 'c10c05eb69264f64904434c57ad3ba2b'
                            source_artifact: 'ba4c7641ee36414696a8cd1baa4a45e8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '45b0ab961e6b429a9e70b6149640e9d7'
                        key: {
                            name: 'x_snc_wf_runbook_case'
                            element: 'disposition'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '4b31aff7396f4ebcb09f6f431b2bc85e'
                        key: {
                            application_file: '29cbe81d728946bb98e643662979f8ba'
                            source_artifact: 'ba4c7641ee36414696a8cd1baa4a45e8'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '54155476f72247edb0d67272f7f52cfa'
                        key: {
                            name: 'x_snc_wf_runbook.operator'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '581f5682b0044cc7b913f2e652f61fdf'
                        key: {
                            name: 'x_snc_wf_runbook_case'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '68664d318b0c4e78969303e17e5df76e'
                        key: {
                            name: 'x_snc_wf_runbook_case'
                            element: 'rationale'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '72e49bcedd7044658596c0565989c1ad'
                        key: {
                            sys_security_acl: 'abb911bea9994b349033269fffc3e091'
                            sys_user_role: {
                                id: '54155476f72247edb0d67272f7f52cfa'
                                key: {
                                    name: 'x_snc_wf_runbook.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '81c27b2f749842fe91265d1aa2941540'
                        key: {
                            name: 'x_snc_wf_runbook_case'
                            element: 'subject'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '89c1b98d79054e95ad53b0c4a6a0db63'
                        key: {
                            name: 'x_snc_wf_runbook_case'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '8b5950848b8043938ba1de0579c0d348'
                        key: {
                            application_file: 'fda364e8cbeb46a9b7626d861bbcca0d'
                            source_artifact: 'ba4c7641ee36414696a8cd1baa4a45e8'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'adcfcf7dcbc24515923782962ce2aeaf'
                        key: {
                            name: 'x_snc_wf_runbook_case'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b0228b6cd9b04ad39595af752ad53d9f'
                        key: {
                            sys_security_acl: '5e3e6da064754658ba6794bb48b9ecee'
                            sys_user_role: {
                                id: '54155476f72247edb0d67272f7f52cfa'
                                key: {
                                    name: 'x_snc_wf_runbook.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: 'ba4c7641ee36414696a8cd1baa4a45e8'
                        key: {
                            name: 'x_snc_wf_runbook_live.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bce9cf133efc490c8cb187559ec3cc1d'
                        key: {
                            name: 'x_snc_wf_runbook_case'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'c10c05eb69264f64904434c57ad3ba2b'
                        key: {
                            name: 'x_snc_wf_runbook/bundle.js.map'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'df75452ea49545f5bbd2315014b1cc51'
                        key: {
                            sys_security_acl: '3616e3116a19451f8f24e5adc71054b7'
                            sys_user_role: {
                                id: '54155476f72247edb0d67272f7f52cfa'
                                key: {
                                    name: 'x_snc_wf_runbook.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ecc460d231c94f7fa2ff9de9f6965b4f'
                        key: {
                            name: 'x_snc_wf_runbook_case'
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'fda364e8cbeb46a9b7626d861bbcca0d'
                        key: {
                            name: 'x_snc_wf_runbook/bundle'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fe62563b360b4c51babb50dea22d956e'
                        key: {
                            name: 'x_snc_wf_runbook_case'
                            element: 'disposition'
                            language: 'en'
                        }
                    },
                ]
            }
        }
    }
}
