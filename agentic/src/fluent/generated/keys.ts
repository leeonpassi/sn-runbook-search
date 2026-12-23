import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '503f8dde55345ff3aa7fcdc6d8d924d3': {
                        table: 'sn_aia_agent'
                        id: '503f8dde55345ff3aa7fcdc6d8d924d3'
                    }
                    '9164a3eb3c4b5116beecbdcd6aaf475b': {
                        table: 'sn_aia_usecase'
                        id: '9164a3eb3c4b5116beecbdcd6aaf475b'
                    }
                    'agent-access': {
                        table: 'sys_security_acl'
                        id: 'd5ce2e2c0302429595620c437fb7ae41'
                    }
                    api: {
                        table: 'sys_ws_definition'
                        id: 'f3f6a16078a2484db0a030eeec0c2d41'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'fd845e656c184267a78291eb01260797'
                    }
                    'deny-create': {
                        table: 'sys_security_acl'
                        id: 'a9bbc427a3ee4033ac6895dc763b6bd7'
                    }
                    'deny-delete': {
                        table: 'sys_security_acl'
                        id: 'b5ad7d350af94b1491d8979fea0b6027'
                    }
                    'deny-write': {
                        table: 'sys_security_acl'
                        id: '590e6605f00441aa9082c6e3ffa22816'
                    }
                    'flow-access': {
                        table: 'sys_security_acl'
                        id: '827081f263d94934bafcc729ea2ca0aa'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: '7ee01a9428da4f6e97df05c5ae2e9783'
                    }
                    nav: {
                        table: 'sys_app_application'
                        id: '43fefa24d3264af880aaac2bc7648973'
                    }
                    open: {
                        table: 'sys_app_module'
                        id: '4aac54ed9b4c4c6b9dddced8d29bf611'
                    }
                    operate: {
                        table: 'sys_ws_operation'
                        id: '8772284352c24beaabcfed90f1f93339'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: 'b5bfa856416a4dfbb1f4d7c98aa51bd5'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'ced572bd9165426a8f470c81c82b4fa3'
                    }
                    page: {
                        table: 'sys_security_acl'
                        id: 'fecb13a48305472e8e5125d1bc342628'
                    }
                    src_server_brief_js: {
                        table: 'sys_module'
                        id: 'f44c6d8afdcb427fabed27976eba44d3'
                    }
                    src_server_inspect_js: {
                        table: 'sys_module'
                        id: 'cf816b5723ca468a97b01797febc7563'
                    }
                    src_server_operate_js: {
                        table: 'sys_module'
                        id: 'bc3590328f474587abfebdc9edf55985'
                    }
                }
                composite: [
                    {
                        table: 'sn_aia_usecase_config_override'
                        id: '02399eb647a545dfba1a833f4ff3ec27'
                        key: {
                            usecase_configuration: '9164a3eb3c4b5116beecbdcd6aaf475b'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '02fe038e3a484095abd2985762972e42'
                        key: {
                            sys_security_acl: 'fecb13a48305472e8e5125d1bc342628'
                            sys_user_role: {
                                id: '0c760c00bd3f4ac7962f6572ef89d558'
                                key: {
                                    name: 'x_snc_ai_runbook.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_team_member'
                        id: '03c247d872e240fc83f6dd70fe8606d1'
                        key: {
                            agent: '503f8dde55345ff3aa7fcdc6d8d924d3'
                            team: {
                                id: '762eb85aac974f56832474b36209ee0f'
                                key: {
                                    name: 'Runbook Search specialists'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: '0798043cf3f54ea3bfafc8d3fd60bf00'
                        key: {
                            agent: '503f8dde55345ff3aa7fcdc6d8d924d3'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '0c760c00bd3f4ac7962f6572ef89d558'
                        key: {
                            name: 'x_snc_ai_runbook.operator'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '1af681b9302e4b5eb7f354d21c62f2f9'
                        key: {
                            name: 'x_snc_ai_runbook/bundle'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1b1d0d87d1a043ff937aa4971b7317b8'
                        key: {
                            name: 'x_snc_ai_runbook_case'
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '21c7840edac34893970fed9a14f00c3d'
                        key: {
                            application_file: '9db80ac937024ea1b070a6c24fd4f657'
                            source_artifact: 'aa46fd7706e64f659b9842a35d3925ce'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '22a57d2e626f46bea9683b693e710044'
                        key: {
                            sys_security_acl: 'b5bfa856416a4dfbb1f4d7c98aa51bd5'
                            sys_user_role: {
                                id: '0c760c00bd3f4ac7962f6572ef89d558'
                                key: {
                                    name: 'x_snc_ai_runbook.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '231ee3050c734f83bf3d898886aac9bc'
                        key: {
                            application_file: '1af681b9302e4b5eb7f354d21c62f2f9'
                            source_artifact: 'aa46fd7706e64f659b9842a35d3925ce'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '2c8bc79cf7924e76a39bf45dd9619c4a'
                        key: {
                            name: 'x_snc_ai_runbook/bundle.js.map'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '460e51c8de4546fdbf64b790a18abde8'
                        key: {
                            sys_security_acl: '7ee01a9428da4f6e97df05c5ae2e9783'
                            sys_user_role: {
                                id: '0c760c00bd3f4ac7962f6572ef89d558'
                                key: {
                                    name: 'x_snc_ai_runbook.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '4dee8f0188e64593ada9a09f67e6d8d1'
                        key: {
                            agent: '503f8dde55345ff3aa7fcdc6d8d924d3'
                            tool: 'c0cccca3baee4261a62bf60d172d4a89'
                            name: 'x_snc_ai_runbook_brief'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '54e24eb83f0a4eb7ab04fb6ec4dd5640'
                        key: {
                            name: 'x_snc_ai_runbook_case'
                            element: 'disposition'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5561b5f310484a21be29b1c565fed66f'
                        key: {
                            sys_security_acl: 'd5ce2e2c0302429595620c437fb7ae41'
                            sys_user_role: {
                                id: '0c760c00bd3f4ac7962f6572ef89d558'
                                key: {
                                    name: 'x_snc_ai_runbook.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5876c54fffed47d6ad666fb6de9f90b9'
                        key: {
                            name: 'x_snc_ai_runbook_case'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '61cb0b8c29da43acb06f2de961bf95c9'
                        key: {
                            name: 'x_snc_ai_runbook_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '658b46e21518474ca2ab165576d5ef10'
                        key: {
                            name: 'x_snc_ai_runbook_case'
                            element: 'rationale'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '6aa6bc3aebae4a5f8e65f8008dedc4a1'
                        key: {
                            name: 'x_snc_ai_runbook_case'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '6d31593b1c9d445f81db3a03cb8344cb'
                        key: {
                            agent: '503f8dde55345ff3aa7fcdc6d8d924d3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '712c944768284d83ab1a20f3a8f4f808'
                        key: {
                            name: 'x_snc_ai_runbook_case'
                            element: 'disposition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_team'
                        id: '762eb85aac974f56832474b36209ee0f'
                        key: {
                            name: 'Runbook Search specialists'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7c3b4938a1e54258b7f2bc57036d305c'
                        key: {
                            name: 'x_snc_ai_runbook_case'
                            element: 'subject'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7c5905775e3643eb99108cfbefd82a65'
                        key: {
                            sys_security_acl: '827081f263d94934bafcc729ea2ca0aa'
                            sys_user_role: {
                                id: '0c760c00bd3f4ac7962f6572ef89d558'
                                key: {
                                    name: 'x_snc_ai_runbook.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '9510d5a0877d47598c05660599b2d3c8'
                        key: {
                            name: 'x_snc_ai_runbook_inspect'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9db7c84cb1da4424b5c4bcb9d9625e72'
                        key: {
                            name: 'x_snc_ai_runbook_case'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '9db80ac937024ea1b070a6c24fd4f657'
                        key: {
                            endpoint: 'x_snc_ai_runbook_assist.do'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a6951991f9694d319dd10068a94278bb'
                        key: {
                            name: 'x_snc_ai_runbook_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: 'aa46fd7706e64f659b9842a35d3925ce'
                        key: {
                            name: 'x_snc_ai_runbook_assist.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'b0d00f5a75c243199a7399870c4439b3'
                        key: {
                            name: 'x_snc_ai_runbook_case'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: 'c0cccca3baee4261a62bf60d172d4a89'
                        key: {
                            name: 'x_snc_ai_runbook_brief'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: 'c6418c1251e64cc0b2766c59b7b755af'
                        key: {
                            target_id: '9164a3eb3c4b5116beecbdcd6aaf475b'
                            version_name: 'Operator request'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'c8c4c798d6fe48669e70816342392931'
                        key: {
                            application_file: '2c8bc79cf7924e76a39bf45dd9619c4a'
                            source_artifact: 'aa46fd7706e64f659b9842a35d3925ce'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cb2e873061c64b4f964e0b816d1c9e6c'
                        key: {
                            name: 'x_snc_ai_runbook_case'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: 'e70a2f8e4cde4f3c8eb939af09b97923'
                        key: {
                            agent: '9164a3eb3c4b5116beecbdcd6aaf475b'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: 'ec258661fa214ca6a4f1b8db97072437'
                        key: {
                            target_id: '503f8dde55345ff3aa7fcdc6d8d924d3'
                            version_name: 'Evidence review'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: 'fa697ca5bb814c1cbf7224763d7c1545'
                        key: {
                            agent: '503f8dde55345ff3aa7fcdc6d8d924d3'
                            tool: '9510d5a0877d47598c05660599b2d3c8'
                            name: 'x_snc_ai_runbook_inspect'
                        }
                    },
                ]
            }
        }
    }
}
