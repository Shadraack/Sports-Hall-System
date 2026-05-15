import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    approval_decision_processor: {
                        table: 'sys_script'
                        id: '8449ff2068f4432f97d2ffaa4d624323'
                    }
                    approval_workflow_trigger: {
                        table: 'sys_script'
                        id: '1f6de19529d642708e23d8b1382dfe83'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '074b38577b2b43adbfe5a059cab4de96'
                    }
                    booking_conflict_validation: {
                        table: 'sys_script'
                        id: 'afa46a959c834798a4e12af9f268f919'
                    }
                    booking_default_values: {
                        table: 'sys_script'
                        id: 'e56f2a975dc14468be081a77bef48fd0'
                    }
                    booking_status_notification: {
                        table: 'sys_script'
                        id: 'e40fb55059844261a69b6d9d229965a8'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'aef3c8736dbb4c7b94cf6d34e3c0aef0'
                    }
                    sports_hall_1: {
                        table: 'x_1952810_sports_h_sports_hall'
                        id: 'bee2b3b90d6a42ca8110ca0c861ac2d5'
                    }
                    sports_hall_2: {
                        table: 'x_1952810_sports_h_sports_hall'
                        id: 'f58c8dfca0af45ecb0e8e0eaf0d3ff97'
                    }
                    sports_hall_3: {
                        table: 'x_1952810_sports_h_sports_hall'
                        id: '57ee105cd7ff461cb0fb6e9dd4e95473'
                    }
                    sports_hall_4: {
                        table: 'x_1952810_sports_h_sports_hall'
                        id: '6c886bba7fa44cdf83fea3947c5f8a3b'
                    }
                    sports_hall_5: {
                        table: 'x_1952810_sports_h_sports_hall'
                        id: 'c885ad3384de46a3a73a90f51072d225'
                    }
                    'src_server_approval-workflow_js': {
                        table: 'sys_module'
                        id: 'f3f82453aa5a4b379ed2a063543c581b'
                    }
                    'src_server_booking-logic_js': {
                        table: 'sys_module'
                        id: 'b292e469f2e248f3ac6e888cda011ca5'
                    }
                }
                composite: [
                    {
                        table: 'sys_choice'
                        id: '03fa0102d2e64edf8c579d1889cb1a5c'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                            element: 'status'
                            value: 'closed'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '09b1090380584ad6ba7802621c48c77c'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0f471c765bb14f379970ee7a6570ed84'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1d2e3c2879bf48b499d8768945d3bd41'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                            element: 'capacity'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2621b23f52b149438f2490eaab37193f'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2a5952860e8b409a8d0f400b256e4fbe'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                            element: 'booking_status'
                            value: 'completed'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2aea9f2ac3b00310371d71fdd401319a'
                        key: {
                            sys_ui_section: {
                                id: 'e6ea9f2ac3b00310371d71fdd4013175'
                                key: {
                                    name: 'x_1952810_sports_h_sports_hall'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'location'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2eecf139cfd04725b74161fe629e20d0'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3713cc93b0724ec7a5adc5d001b0fe47'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '3e0e22103ab448f8a02be5f48b637121'
                        key: {
                            name: 'x_1952810_sports_h_booking_portal.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '415cdc2134cd4ba6a0d5636bd2e15afc'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                            element: 'booking_status'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '426c8e2edabd4287b88f348ff5d45bca'
                        key: {
                            name: 'x_1952810_sports_h.sports_hall_user'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '484d3e7933c64f16a67f677eeb31068c'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                            element: 'start_time'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '52b40a2b2794481c81c1d685d9458019'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '53ce647e85b34b608cce8f464a579925'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                            element: 'booking_status'
                            value: 'cancelled'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '56a91e9bdef14132ac2591cacff2b00e'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                            element: 'end_time'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '5890db2b0e2e4b05b554a6554129cf38'
                        key: {
                            endpoint: 'x_1952810_sports_h_booking_portal.do'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5eab64978b854dc4a41dc707fad69b86'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                            element: 'available_sports'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '63f702fa72a7414d81492206732f1dc9'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                            element: 'start_time'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '68b5aaff201c43e8a4056e0c059472af'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6e6aba6a6c4e46e9b74b183f1a6bedf5'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                            element: 'booking_status'
                            value: 'rejected'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6eea9f2ac3b00310371d71fdd4013199'
                        key: {
                            sys_ui_section: {
                                id: 'e6ea9f2ac3b00310371d71fdd4013175'
                                key: {
                                    name: 'x_1952810_sports_h_sports_hall'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '74fe856b1ece4fe6a081ba1daf8da8c4'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '7998058e376c4b9c83b6d623ef09aa56'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '7f15f325beed403b80a6729c2e38db39'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '84e006533f18482c901d95be4c38024c'
                        key: {
                            application_file: '5890db2b0e2e4b05b554a6554129cf38'
                            source_artifact: '3e0e22103ab448f8a02be5f48b637121'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '852a7618a16049dda4531d9f7ce932dd'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '8bd8e17d83ad4007839029952994791c'
                        key: {
                            name: 'x_1952810_sports_h/main.js.map'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '91f10ff4b2fe4e54a330c5a5832775d3'
                        key: {
                            application_file: '8bd8e17d83ad4007839029952994791c'
                            source_artifact: '3e0e22103ab448f8a02be5f48b637121'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '993ff36a6ede4e3e82b92f45fc3f5a1f'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                            element: 'capacity'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'a1643b7896f545e3afdd6e9b2e9bc0c4'
                        key: {
                            name: 'x_1952810_sports_h/main'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a2ea9f2ac3b00310371d71fdd4013199'
                        key: {
                            sys_ui_section: {
                                id: 'e6ea9f2ac3b00310371d71fdd4013175'
                                key: {
                                    name: 'x_1952810_sports_h_sports_hall'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'aabc078cabf84b3a8dd19d5373f25383'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                            element: 'requester'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ac5a340106074152ba99796032214309'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                            element: 'status'
                            value: 'reserved'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'b1dc20ddd5634c65a7425960cfae0a8d'
                        key: {
                            category: 'x_1952810_sports_h_booking_request'
                            prefix: 'BRQ'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b27ef5b61f294fcf9d5ba998e5bcfb10'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                            element: 'booking_status'
                            value: 'approved'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b5f3f507b71842b69e32883c87c31e45'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                            element: 'booking_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bd57a49a7f3844b0b75e7c8418a8b309'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bde1afc32c9446868ca31031537a8250'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bffa13e3be224fe0a5f060f99737d80b'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                            element: 'purpose'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c26808da8a4b474bbc24885df13de779'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                            element: 'location'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cc58869c56f04b74b7540dfd21011007'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                            element: 'booking_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cc694f2ecea5453d8562b170468f10d0'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                            element: 'requester'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cc771beab8a14801944aecc3f62e4203'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                            element: 'end_time'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cc799e4c4d8041fc8c74ec7dfbd9aeb6'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                            element: 'available_sports'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd2f160bd78f94410990c0e40a6f28efc'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                            element: 'status'
                            value: 'available'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd437ca69403b4b789f67001c3f55dc2b'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                            element: 'status'
                            value: 'maintenance'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd47a7ebd223a4929976d7d67a92e2ea0'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                            element: 'sports_hall'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'd5b23d6d838943db8dbf924d2f7fcb39'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd6fe937832774b67a00e7e2e6bacd3d8'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                            element: 'location'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e22679302c3b40cebc443d76c4bd13bf'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                            element: 'purpose'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e2ea9f2ac3b00310371d71fdd401319b'
                        key: {
                            sys_ui_section: {
                                id: 'e6ea9f2ac3b00310371d71fdd4013175'
                                key: {
                                    name: 'x_1952810_sports_h_sports_hall'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'capacity'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'e6ea9f2ac3b00310371d71fdd4013175'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e6ea9f2ac3b00310371d71fdd4013198'
                        key: {
                            sys_ui_section: {
                                id: 'e6ea9f2ac3b00310371d71fdd4013175'
                                key: {
                                    name: 'x_1952810_sports_h_sports_hall'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'available_sports'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'e7f51a1da652473b862227c8d25cc292'
                        key: {
                            name: 'x_1952810_sports_h.sports_hall_admin'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'e81257940722422f8c8447161b58db40'
                        key: {
                            application_file: 'a1643b7896f545e3afdd6e9b2e9bc0c4'
                            source_artifact: '3e0e22103ab448f8a02be5f48b637121'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'eaea9f2ac3b00310371d71fdd4013197'
                        key: {
                            sys_ui_section: {
                                id: 'e6ea9f2ac3b00310371d71fdd4013175'
                                key: {
                                    name: 'x_1952810_sports_h_sports_hall'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ee541b618d06402696d3f42e52f3f7b1'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                            element: 'sports_hall'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'f566133ebb3c4aa98a90bdb86796d522'
                        key: {
                            name: 'x_1952810_sports_h_sports_hall'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fb8419d3d5ba433d9f5d79266f20f746'
                        key: {
                            name: 'x_1952810_sports_h_booking_request'
                            element: 'booking_status'
                            value: 'requested'
                        }
                    },
                ]
            }
        }
    }
}
