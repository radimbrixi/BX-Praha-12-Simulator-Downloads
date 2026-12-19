const bxArchiveFetch=(()=>{const base=new URL('./',document.currentScript.src),files={"godot.pck.gz.bin":"984947a1fc10a965bfac7af7bc6a28bd8aa611350c6d88658b5d15239e34f086","godot.wasm.gz.bin":"1aee48da3a9000d99eaaae12ea225e94bca5cd7ee867699ef38f4871ff918cca","_framework/GodotSharp.wasm.gz.bin":"87eb6cb0ef90b5f228bec830b76c4ec8296ea9478e2f14aefcdc0a0e001a30ef","_framework/icudt_CJK.dat.gz.bin":"e72577efc4326bd4229fbbc50d56c5c2bddb3361c890a35fd6af5f9b8fbd9eb0","_framework/icudt_EFIGS.dat.gz.bin":"eafb275ba1024ff8eb3928a55ceda30c5ce1e3b73cb597b9087ec2030c080b3e","_framework/icudt_no_CJK.dat.gz.bin":"a50b24bd5080d3bc926724383082be902c150d1a53624b7d7b03d9e5bcd53ff8","_framework/Metro.web.wasm.gz.bin":"49129a04d3f194d44bcea716e85ad74c6dbebeb876e8968a9c328f1be795225f","_framework/Microsoft.CSharp.wasm.gz.bin":"3ff6a03a7fa0ad240ff3e93b913ebadc3a15e0e14d4f1ee30d2c02ddddaf95d0","_framework/Microsoft.VisualBasic.Core.wasm.gz.bin":"5f9dbf3f45997e74a753d9862b101ff47844e730c16be7eaa4b9b48a45dd4b37","_framework/Microsoft.VisualBasic.wasm.gz.bin":"e62554fb5ee42f5fdc13ce8042fd007d1b2977c33f505650abe15794aa970e01","_framework/Microsoft.Win32.Primitives.wasm.gz.bin":"97b06ce75c2974df4ec9c46048d63a75d1c27ac95d9225c34db111230c92dc72","_framework/Microsoft.Win32.Registry.wasm.gz.bin":"d76f279bad0c288fb1325d2736524cc0107f3115b3f83cf69f49c18ad76aea12","_framework/Modrany.wasm.gz.bin":"814551b6ff2d1751dbfb8c70a84bc4a049ab27ae3ee4aafdb5252f66e49246f1","_framework/mscorlib.wasm.gz.bin":"b97ba0cab3eb0bea2e582842b3849fbb51ed091a950a94a612385b02b8dd3b86","_framework/netstandard.wasm.gz.bin":"9b18651fcd11ac8fc2a879fdcb86efc07ad2c4597ed290eb6f7bb4cc45e88f13","_framework/System.AppContext.wasm.gz.bin":"dd268f091a2959376ffb7b97d30aadfb0d3ed06a9b853819c4f13a73d65c21aa","_framework/System.Buffers.wasm.gz.bin":"7773e406f6e81a39d4d0750d126d9fe5828df05bdcafca17345381e81877bc0d","_framework/System.Collections.Concurrent.wasm.gz.bin":"6f78221ee08ca0e43cc230bc7335c63206203b60b2f44680052165bb594c4a94","_framework/System.Collections.Immutable.wasm.gz.bin":"e2beaa8be2af603183d32a932ad4eeedf7adcd831c4788c5cdd001434fc26400","_framework/System.Collections.NonGeneric.wasm.gz.bin":"b6d607e91c67f932dbd58ea808e8c6a59af115e52a466b98cf020f1a5cd34754","_framework/System.Collections.Specialized.wasm.gz.bin":"33864dc9f69d1afeafb00c687fcc0f043fca100297c29a27c61652a91ac4d317","_framework/System.Collections.wasm.gz.bin":"29f32563278c8997a0454f7920e1f73f00d8741fd0013c7ef85a22def2440170","_framework/System.ComponentModel.Annotations.wasm.gz.bin":"e32158b970274218fe8575437353effa4aeaaca2a611fa365491dc3865449b00","_framework/System.ComponentModel.DataAnnotations.wasm.gz.bin":"bfddc8565efd5cea5b5e852c148036cc1b185bb751188375c83c6f8e2084422a","_framework/System.ComponentModel.EventBasedAsync.wasm.gz.bin":"e0540e463a947a8e40f3980e6f9a0d941e4bb69be820ada09bddf820732230f0","_framework/System.ComponentModel.Primitives.wasm.gz.bin":"a43b9d6afdbde579f2208a7fa06187f6ca81c8e4313f6a6266cc1d1117f653f6","_framework/System.ComponentModel.TypeConverter.wasm.gz.bin":"94a6b1937914180ae585dd69de5ab7f71d2e269b431f8a2be6e4253972bc4a78","_framework/System.ComponentModel.wasm.gz.bin":"75323dd5571c8126cff906d57478adec6a5b5dce32e3664dd5a5a632710eb8b0","_framework/System.Configuration.wasm.gz.bin":"a2bc38a9bd4836968c50ef0583b902f1f6e8a2c4b4193849816211a9a2739fe1","_framework/System.Console.wasm.gz.bin":"0c5bb748db5b3992c0e0cb527a4c8c81400cc5d9c3b40265b2f20ec1b452d750","_framework/System.Core.wasm.gz.bin":"52faa649ccc4ad81af66dd00a42e20e66381c56a38d79c91bdc7d104b538c200","_framework/System.Data.Common.wasm.gz.bin":"c61d9bb6dffbb45a6a65c540ebc4ba915eca4a985a25a940d266adf5a9f37c93","_framework/System.Data.DataSetExtensions.wasm.gz.bin":"b76b0ef2ede79a46aa860ac2ad595e5945bce96993bceb76df24f2cd7cf9c686","_framework/System.Data.wasm.gz.bin":"6e041e8a4ca9781be84f97a4c1eb4ffd52b997b6631c753b36fd259ebdf90d32","_framework/System.Diagnostics.Contracts.wasm.gz.bin":"bf36610a3bebd896fcf96532e6c99af39f03abeecbc169d23637c5d5702240c3","_framework/System.Diagnostics.Debug.wasm.gz.bin":"d58f79b5dcea29d36a5ca9accc8ceebd74ae957125680159b025c8eb4f100940","_framework/System.Diagnostics.DiagnosticSource.wasm.gz.bin":"1aea0130d166642bfbe82036d10f6fddb2472b314804a7acd4cfb30ac50bddee","_framework/System.Diagnostics.FileVersionInfo.wasm.gz.bin":"c6aca8ab732843ae517797bbfaac7f5197c61057c5976ae84ba1db8b8b45140d","_framework/System.Diagnostics.Process.wasm.gz.bin":"a01ceb6ea09e54e11d4aa755b4ac73f329ec8cca485d13c240b80e3246d47b1c","_framework/System.Diagnostics.StackTrace.wasm.gz.bin":"ba4859fad7bd88579fe72f5a4916780a71b96c59231d43953082b859249ade22","_framework/System.Diagnostics.TextWriterTraceListener.wasm.gz.bin":"c8f8e9cd226aa68eeb4f5d14aaa9f5065e7d756c25793dfe7d4c88161e22c693","_framework/System.Diagnostics.Tools.wasm.gz.bin":"4b1bec88ebd7133595617014f64286e78262f55d20a1a825e852033023d2e2fc","_framework/System.Diagnostics.TraceSource.wasm.gz.bin":"b2d362781ce5eb305b3fa502d9b1e1350b7659d35769a0f1157e4f0a72ec9dbe","_framework/System.Diagnostics.Tracing.wasm.gz.bin":"09ca31f0db9b7346fb2edbcb5874384bc206fba27c6bfa4b0ad969ce6b338144","_framework/System.Drawing.Primitives.wasm.gz.bin":"60533b2dfc3c1a21b8a37d01b89422b12e1ed6ee6d465fa793ec4c85c17fba64","_framework/System.Drawing.wasm.gz.bin":"cf8c867b859b4b44f7acce2700f9a57914ce9c6308db9ca9dcf69dbdffb862c0","_framework/System.Dynamic.Runtime.wasm.gz.bin":"8c2e8a9f96b17cf12347ddfa677193c6e339dfc7603c3d538948ce969e86c7d4","_framework/System.Formats.Asn1.wasm.gz.bin":"33a9f7de9323d42c80bc7b189be122163eec78e58ed9274745a8e7c3cf6f3f2d","_framework/System.Formats.Tar.wasm.gz.bin":"c801e78c9cee2e0e13b6be33358c50146b82af28083ce94d4d07e0415b3b636c","_framework/System.Globalization.Calendars.wasm.gz.bin":"2800aec8e3b4e3e2113261bb960617416521732e30b01bb72fed7975202914cb","_framework/System.Globalization.Extensions.wasm.gz.bin":"4e3a50dd780317f5ea61874c3f94417f0b25c153d2a546fbb4003b93d99e51c3","_framework/System.Globalization.wasm.gz.bin":"022a69417a51763636c0c6dc6c3135ccb09929227e949610ab4935bbe917bbfb","_framework/System.IO.Compression.Brotli.wasm.gz.bin":"dee8e8daecd2766b93bf4844dc1420086196b9b791810f59c45493dc78ba3009","_framework/System.IO.Compression.FileSystem.wasm.gz.bin":"562efdf2cab0a1a0d90356bb62ba56b1177533be9b791503e8daa78888920332","_framework/System.IO.Compression.wasm.gz.bin":"194699140abd3bb45019e1a5750bc81f0214b5f4feb7b281f216838e6350350f","_framework/System.IO.Compression.ZipFile.wasm.gz.bin":"0fe6e535806beb28d50eac2251b97b477001be786980162e850292f9fc2d7d5e","_framework/System.IO.FileSystem.AccessControl.wasm.gz.bin":"158b9b8b478b0c5b0c34fd07ea2d7ec585f507a327c56c9830f1a88849eff929","_framework/System.IO.FileSystem.DriveInfo.wasm.gz.bin":"a67c5e8e11d053e0c13ee2272f4e0750b25d6abe2f0326108660dc8cd3248519","_framework/System.IO.FileSystem.Primitives.wasm.gz.bin":"7c3f25e965abc1c24f1f5448cb66a302493f52949598746c538364fcf8f36971","_framework/System.IO.FileSystem.wasm.gz.bin":"abcc304a3bb1b4c3a8c95e1d27feaf33bcdbc4cc5601ede50e32c1bc335f45b4","_framework/System.IO.FileSystem.Watcher.wasm.gz.bin":"fbad3c9f6ed02cb289172cd31b56b70a6ed16d521e237b1e121f9be51fb835e2","_framework/System.IO.IsolatedStorage.wasm.gz.bin":"e18990c60e6937fca9a8ad9fc4400745486e748d2f20273688102852e583f0ad","_framework/System.IO.MemoryMappedFiles.wasm.gz.bin":"036dcdf37391b17e46da5b477dbd9314ffa72e7e1b84041461e40e652a3d7f9c","_framework/System.IO.Pipelines.wasm.gz.bin":"a8b5ebc52f7a85c15b9a4cda66860b3e06c13d6477f9b8a4258450a3428be182","_framework/System.IO.Pipes.AccessControl.wasm.gz.bin":"701d32860c7bc20d9a84bc8d4e476c40843179e95461428f99f4f487e3d1c73a","_framework/System.IO.Pipes.wasm.gz.bin":"7c6feae0b81e52c0d2d7fa9daee50d8020d68c50468b4fde6683c428ed6a2ec7","_framework/System.IO.UnmanagedMemoryStream.wasm.gz.bin":"30ae4b8b82baca4eca3015939db813c91a0bd372ae44f2f9724412b4f94c6c23","_framework/System.IO.wasm.gz.bin":"e86d64516ddf1f412a3b63a911b01b57b73dbf8dabbbe9b0564a8b6c4797da3d","_framework/System.Linq.AsyncEnumerable.wasm.gz.bin":"24d7e71e4b9f33e242e8a663ca640e46faca34a932069f52c5ee87bac9bf41f2","_framework/System.Linq.Expressions.wasm.gz.bin":"3effa2ceb2572935fceaffe7d6f25a3599062327a916d88d199cfde714e607b0","_framework/System.Linq.Parallel.wasm.gz.bin":"c6102e4179c844b86729b5cd3dc761064171528510286beeef05ec2fcb92e437","_framework/System.Linq.Queryable.wasm.gz.bin":"cf48bae38e27395d09d4e9b02f9042a9aadaf9b49a6df7e7c3b05893830ea2c7","_framework/System.Linq.wasm.gz.bin":"d95aeee471a094726da488704fa41a59c8ec890fc96df1d177c175e3dc69c507","_framework/System.Memory.wasm.gz.bin":"74d674209c739e8eee78cde17dbe66dcb39ff6f24d5df9b85d1b033d92ddd001","_framework/System.Net.Http.Json.wasm.gz.bin":"4eb6ad9d38a28f02fc06f6543164561e2a4c7550ad83f2cb94c6585860e39dcc","_framework/System.Net.Http.wasm.gz.bin":"84754da9a4de4c1cfe5beaface0cd930fa85e6ceffc2bb0aef74af89e433895b","_framework/System.Net.HttpListener.wasm.gz.bin":"0abe22ab39cafc591579c34b5ad41813fcf21c28993bcf979eed7ff1e08f7749","_framework/System.Net.Mail.wasm.gz.bin":"f630faa0d448190a2046d0a105de0e0209f004483e0bd05da05e0fef7b5a8194","_framework/System.Net.NameResolution.wasm.gz.bin":"cd68f9d0705addcb1bd19b3d1f9fdb19974cf52d600c13a67ec0312aca1aa02b","_framework/System.Net.NetworkInformation.wasm.gz.bin":"83d4b61cabb2a75320e7937268e6e19d080eff18fcd541fb505e8d27ef1c801b","_framework/System.Net.Ping.wasm.gz.bin":"629bf91d5427e8814225ef79dab81ff4096946ea3afc757267ea549cd71f180f","_framework/System.Net.Primitives.wasm.gz.bin":"b6f293718a6efe401bbd69daaf7a3d1fe5b9c09625997ddcfd607e44e16d32de","_framework/System.Net.Quic.wasm.gz.bin":"f94cb4272560e8071267cf69c37be787af000ec003586503289bec84ee3e674a","_framework/System.Net.Requests.wasm.gz.bin":"5d13a6d97a1c4413fcc260f2854ced3bedfc3eb9b89aa6e192d410a427d3001e","_framework/System.Net.Security.wasm.gz.bin":"24fd9780339f5da5f0d5226199e6600e8b6985aa41e4c94874678e7c453d48b8","_framework/System.Net.ServerSentEvents.wasm.gz.bin":"5f37be080dbc0d4ff7856a21197ec55d7a99fc682f4468c690ce00b9de878699","_framework/System.Net.ServicePoint.wasm.gz.bin":"3faea00b3c9d7b9a5eb259d6be3d7087d40de5f12e88c1fc823798a6669825e8","_framework/System.Net.Sockets.wasm.gz.bin":"3482741bd5f64d292bb156738e21a4c3e8559208f6117f7ce18102bf0f447631","_framework/System.Net.wasm.gz.bin":"cd19c08726a20bdfc9147b23d4ff2f391492eb006a994e75b47bf5a402f23d54","_framework/System.Net.WebClient.wasm.gz.bin":"868fc4cdb5f6dfa6ebe2d1a9307bc0bfb3d14f1442fde4e423bf9d037c094182","_framework/System.Net.WebHeaderCollection.wasm.gz.bin":"6aa335f1285413da97a81d68dfb6c5362d7cd2bf6232f5933029dea162c59218","_framework/System.Net.WebProxy.wasm.gz.bin":"0683c22d3faebf9135341104197d173da9bd756a9646c595776afaad7f9a7891","_framework/System.Net.WebSockets.Client.wasm.gz.bin":"8cdf36da23000f620d6d08100ff16b6e35e04cb946615c5fb3f8d6f2d65f3f75","_framework/System.Net.WebSockets.wasm.gz.bin":"85f0160306f720bee8bb7813538ef259fa051be9cca81fe441e2c8044f0ae5a4","_framework/System.Numerics.Vectors.wasm.gz.bin":"c31d4e3b77463499b3f1b859b08ca0ec08c8053573b013e24e35a407da726c69","_framework/System.Numerics.wasm.gz.bin":"afe966aab9650a91e2444c6342f9855085761638fdae593078a7253f1c66d23c","_framework/System.ObjectModel.wasm.gz.bin":"7ce021ee60a8215358855bea9fb6ec7743e60f6bf6843377e2850a79a712ca5c","_framework/System.Private.CoreLib.wasm.gz.bin":"3e4c70d991bb85854a5d62972b5604a1ee17fd648087bd905904eb41a904b269","_framework/System.Private.DataContractSerialization.wasm.gz.bin":"43588b41a8ac8fa6d51c53b1ac6f92fd685f1fbae1decaec45052bf45fc0047a","_framework/System.Private.Uri.wasm.gz.bin":"c307bc4221e3ea307b13e13476fabea0665b4f4b434f9891fc09263ac56cc4d9","_framework/System.Private.Xml.Linq.wasm.gz.bin":"d38e3550d30687f8be7679692d3517f669b687ce2f7850fbe970a3f50ab43781","_framework/System.Private.Xml.wasm.gz.bin":"31282bd10da0d516dbfd76d97e6fa9bd010068e6efd158771b2068347b96c554","_framework/System.Reflection.DispatchProxy.wasm.gz.bin":"8df15015c34a60e1f1e40a9902241daa10c37ab049cb10fa2e11f3d5e1efdf84","_framework/System.Reflection.Emit.ILGeneration.wasm.gz.bin":"00bb789b8e5ab39d93c5b38c7a7243e146d48d7eca51fca8d86a94189aecb135","_framework/System.Reflection.Emit.Lightweight.wasm.gz.bin":"170486014c12c5ac0c70837d1e92ceb50ea58d9eabf8bac16b46caeb62c24f8d","_framework/System.Reflection.Emit.wasm.gz.bin":"f3726cf0be58b239474f46b10646b95b8ae946c14d80c23a4fbb4d2bafeb00d9","_framework/System.Reflection.Extensions.wasm.gz.bin":"dcbdeb8aa7ed46f8f5162b69461b99b3726cefcd48815f2df7f81bf680e11097","_framework/System.Reflection.Metadata.wasm.gz.bin":"4910cc3702e6eb7c4fdf7213c5f7ff0829564b69d2b042ce71e5bd95193b14a8","_framework/System.Reflection.Primitives.wasm.gz.bin":"13d6713c36543ae4cb618088c85bf6fe5de013ef094a88ac5d35cb511360ae28","_framework/System.Reflection.TypeExtensions.wasm.gz.bin":"7571ea4944cd7620ffe8337496cd9a5d8e2b7acc88144ab4fa28594f72accea9","_framework/System.Reflection.wasm.gz.bin":"dd8e95806aba81ce7674ffc922e5fd93c37b07b88877be6d60487599b3bc6bd2","_framework/System.Resources.Reader.wasm.gz.bin":"41ac6d8b9daa8e730c05b9e857300a73b2b15eb42f58c9f15ebcdb9cb642f97c","_framework/System.Resources.ResourceManager.wasm.gz.bin":"3431a8c343cfbf7a13bf009b6ede6a61db899e6055dd7811989cb7c5ab05743a","_framework/System.Resources.Writer.wasm.gz.bin":"5bae79fd7a392fae1a640f023c5abaf8975a37c583939f61a1efc4006912859f","_framework/System.Runtime.CompilerServices.Unsafe.wasm.gz.bin":"4e03dd63a3646db7b9b8b5af29c4b149afc3d91797a47dc7eb6e688836f89e01","_framework/System.Runtime.CompilerServices.VisualC.wasm.gz.bin":"7a11566bdb7a6ebaf7141ae1eadb2009449ea3ea270a0eb61f9149f24af29c0d","_framework/System.Runtime.Extensions.wasm.gz.bin":"9978ce0c973157eeb0e71c3fe71a8de6ae1a3b5469a776ff8e2353764cb9c819","_framework/System.Runtime.Handles.wasm.gz.bin":"422e6f64802fdf005b04a7ace853124fa9e7d8f7a89afe3526ec64982f845cc4","_framework/System.Runtime.InteropServices.JavaScript.wasm.gz.bin":"04db17bf78ac6e3dc801c38e5fc7788fdeea1a6383fccc0f418566bbf572b06c","_framework/System.Runtime.InteropServices.RuntimeInformation.wasm.gz.bin":"4813d68202970f4054a66f33f2707a76cdaf461030943756dd119da1a10c776f","_framework/System.Runtime.InteropServices.wasm.gz.bin":"b18ce09f30545b34a0e848a889842d2f63d9e2b50e73b410d34c4124de884087","_framework/System.Runtime.Intrinsics.wasm.gz.bin":"d6a97c909099cad4c9c048a135b3672f0700cab5df09f172ab4ff545d0b5580e","_framework/System.Runtime.Loader.wasm.gz.bin":"f8c005a0421425bb14a1fd21933c8c0d021dfdb231ac3f007dd79b3667808ecf","_framework/System.Runtime.Numerics.wasm.gz.bin":"ad5d2b7337d3c97195e54daf4d99f85c888a5ae4b8eade1b95ed895da6131cb6","_framework/System.Runtime.Serialization.Formatters.wasm.gz.bin":"d91610df0639045864f436f71fe2e5dff2b79292c31803c2d23d86ed95a7bf03","_framework/System.Runtime.Serialization.Json.wasm.gz.bin":"c915952d68752314e91f096876ec4690eb39f6ace93f5fb10552e9b8dde41d75","_framework/System.Runtime.Serialization.Primitives.wasm.gz.bin":"802c1a8912542fa29ff96cfdccfed568d00813c7493f882ef089a88873c0bca5","_framework/System.Runtime.Serialization.wasm.gz.bin":"bcf56099bc5dca4ff69808ee845bbb3c0b527a731f72d4c13190da3c8879bc13","_framework/System.Runtime.Serialization.Xml.wasm.gz.bin":"992925221b1368565c832ab13fe1b117eb904e7a582b38335d496fb81b18ddd3","_framework/System.Runtime.wasm.gz.bin":"2187540e79e746f25542c1f8ee2651404183cc79f10b58fbbd89b887f0dcf172","_framework/System.Security.AccessControl.wasm.gz.bin":"7f053f83abd7b82641f567b0cf365f15f8f4ae9ba5b88f07f01cfee5112b466f","_framework/System.Security.Claims.wasm.gz.bin":"a82b092653bc603fe1b0d41c439fd00ab05851eab61874c8d687d10c8ae6f06c","_framework/System.Security.Cryptography.Algorithms.wasm.gz.bin":"799a70c7ae963a5791ea625ed104abd5f9415d46291124964d2cd62b5080e136","_framework/System.Security.Cryptography.Cng.wasm.gz.bin":"6400b75d46d3fe0c5f473eed33c8a86182c26b8123eb559d1b7405fb2e7ebf8d","_framework/System.Security.Cryptography.Csp.wasm.gz.bin":"1da3a660c416f7ae2e4434a7032a4cb596d624df2c9ee4fa9b7facd91dcf05e7","_framework/System.Security.Cryptography.Encoding.wasm.gz.bin":"37bf33403f9e2386aaed6cfe676816b630868f1416a7cdffcd1822d71cf8429e","_framework/System.Security.Cryptography.OpenSsl.wasm.gz.bin":"1b5d2e1a9414a6f887b7737db444d38842f98146ffedfd8702fa68957c451e09","_framework/System.Security.Cryptography.Primitives.wasm.gz.bin":"e37067e4288b8b0a1e0decaf691ab1fcbf6805ba8dab83dcd84b78aed18dc962","_framework/System.Security.Cryptography.wasm.gz.bin":"550a76acbb4bc48f6f122414cad86e6d683090c86abaa4b7e8d80ff8cf17f61e","_framework/System.Security.Cryptography.X509Certificates.wasm.gz.bin":"6d8f442a80d7e530a0eb49ef1aa6058dc6eb0fbafc78f0444e732c8c5071c140","_framework/System.Security.Principal.wasm.gz.bin":"36505dcf8b7d936e53230968961bb2bce35d359e577d7d966e6917b75aee13b7","_framework/System.Security.Principal.Windows.wasm.gz.bin":"90b873e52665276d990ae758222a684fde0fbea404e395489e9c30a23bf084bb","_framework/System.Security.SecureString.wasm.gz.bin":"89cad14b2e4ec040b9bf58c3f8b8230a03d91e25b4df52d3a577a3f58bf4697a","_framework/System.Security.wasm.gz.bin":"732b3e8cc932cf520866e9163cb9990dbd5d7b66a79d10c6dabbb681186d4542","_framework/System.ServiceModel.Web.wasm.gz.bin":"219c65d4a72c140219f9e6d3a4cc39448755c0866fb1598e1f38fc7f7b5b7869","_framework/System.ServiceProcess.wasm.gz.bin":"7b1a112e46662689d6b99f69535263a3c1c3a072b5018cdc028ae5dfcadc8f76","_framework/System.Text.Encoding.CodePages.wasm.gz.bin":"cb32249db5a7fb33c04d8bf57bfc9ad8278005486c2a5a542345ac5c2d8004cf","_framework/System.Text.Encoding.Extensions.wasm.gz.bin":"3a240167a1ea89ad06aea762e92821be16d0811eb44c96a896d5dbd673310703","_framework/System.Text.Encoding.wasm.gz.bin":"3c1e3968c863c30dccd68678d2872398e531ade037b67e94163534cef0a552a1","_framework/System.Text.Encodings.Web.wasm.gz.bin":"cefb52d76578c3cadc4a39c59fa736799fab405ea8fc4eca040b8302e48b6611","_framework/System.Text.Json.wasm.gz.bin":"4ff38e9e6aea01d31d44df707f4bb543675b2038b5393131b7ab356b496981be","_framework/System.Text.RegularExpressions.wasm.gz.bin":"470513040aa8b6d906664626884d16085901308dbc7cae72123422460cf656d6","_framework/System.Threading.AccessControl.wasm.gz.bin":"371c6b828aed62396af40ff4fd7b738f0fc42c4d7dfeeb85a62e3a1141082fcb","_framework/System.Threading.Channels.wasm.gz.bin":"25193535b8e0f6dee671c9f9a5b89a5d80c4c3b14882c91c398e87c77c4b2d0e","_framework/System.Threading.Overlapped.wasm.gz.bin":"6d1068809e25b61d9ef7e6ac82d9959e703bc8314006700876b8ef825f51ecf7","_framework/System.Threading.Tasks.Dataflow.wasm.gz.bin":"cae07b9dab64ad88a380101170b38af7566c800ff966790b4661ccc089f517ba","_framework/System.Threading.Tasks.Extensions.wasm.gz.bin":"e5f344fca3d8f17d7d854c7e486c173d977a82d8fcc2918836cc8166d341ac01","_framework/System.Threading.Tasks.Parallel.wasm.gz.bin":"af4dba9fe34e5d648fceb3c01d7e9a02b1641ef575aa7e67d2d10238a4c13dd4","_framework/System.Threading.Tasks.wasm.gz.bin":"58cfbfbd02a30634de338426887cd8c8e35a23ae212fa709922a40e97d57a560","_framework/System.Threading.Thread.wasm.gz.bin":"fc3341b2f822b7dc7ec99b338311110f06b63b7f8eef97ce7cfa29fa9ae9163d","_framework/System.Threading.ThreadPool.wasm.gz.bin":"cedd4929999e1309e5ebbcb14f09263b21d9ee40e5691630807635b2855990a7","_framework/System.Threading.Timer.wasm.gz.bin":"b1163ed6f59a2fc4e6fdaca49c081cc850f56d832a9fe97c8091392ccb2921e1","_framework/System.Threading.wasm.gz.bin":"ea2d20bc24f2e8dcb519d3c30de8ef194402d0417ecbffd7c32f6e67e50c30bd","_framework/System.Transactions.Local.wasm.gz.bin":"46051e8c2e97814dbad56d0482ea439487710ea61fb6b6eba0baa888610edf4b","_framework/System.Transactions.wasm.gz.bin":"a2d5f5e33f2775c1838a9cd6bfe066d8b09977237c138f2247dbd6de58b715ff","_framework/System.ValueTuple.wasm.gz.bin":"bb03a7be02817bbd57f6e749f638eadee6df83e050571330472b699bda6fa5cf","_framework/System.wasm.gz.bin":"d696bf460e6426fb59ee069258c7e8db3286bbc302598c007ae24554f9bc7946","_framework/System.Web.HttpUtility.wasm.gz.bin":"f0ba2b9f9dc84479beb0077068f65c778581cd10b9ada34119a20d34052dd88c","_framework/System.Web.wasm.gz.bin":"2b3aa3fb80f00fb1ef5d5a8b670aa5e32ad9fd55875670cd27c88bd6eb039608","_framework/System.Windows.wasm.gz.bin":"602f99630d41540a9d853b3f7a4a643294f84ef37a316485ea9fa2873d295f47","_framework/System.Xml.Linq.wasm.gz.bin":"0493859aeccc759bb5c711caa720a83593cb8df2a8df6ce910d56940114710e1","_framework/System.Xml.ReaderWriter.wasm.gz.bin":"749f1cf03729d72e2a8c910876d8f10f92297ac13cb94a2ff3e0d6e5577d1e42","_framework/System.Xml.Serialization.wasm.gz.bin":"0b0e5cbc89f654f694cff6af51be061fd7f9ed76e495b7bf26b8cc6297722d03","_framework/System.Xml.wasm.gz.bin":"209115f727a75e04f35ba76f8220ca7c1c80b15598278ec10f5352f68112b6cb","_framework/System.Xml.XDocument.wasm.gz.bin":"5279d396965c1c666c955741673ac0f107a78d513ba9f958f786f96d35091704","_framework/System.Xml.XmlDocument.wasm.gz.bin":"4e96eec4970b6d6cf1c77508ce6694fed4d0fce841339ef4feb0a99a9eb2b9d5","_framework/System.Xml.XmlSerializer.wasm.gz.bin":"cb485cd35471ecfdc040cdd70f79b2011165258570c0dd3662b6c2a994abbcc8","_framework/System.Xml.XPath.wasm.gz.bin":"b89e5f61c61c9011e34921f74157cd3424137c0852f223d189a4275a66f3fbc3","_framework/System.Xml.XPath.XDocument.wasm.gz.bin":"a3fd6a08094d73dc0ec74200f881fde52e795c485d4b183b63448c9940cff65a","_framework/twodog.wasm.gz.bin":"77b24398253d8c16fcf581ce6e31bcfcd416b8ce5bee13e6acea1b2e82b236ee","_framework/WindowsBase.wasm.gz.bin":"427977fdd0aab2f3a02db873ead0e1a40c593b59953d0b7cf48d3631260cd7d6"};return file=>{const url=new URL(file,document.baseURI);const hash=url.href.startsWith(base.href)&&files[url.href.slice(base.href.length)];if(!hash)return fetch(file);return import('./Cache.mjs').then(m=>m.loadArchive(url,hash),()=>fetch(file));};})();
// SPDX-License-Identifier: MIT
// 2dog: this file is part of https://2dog.dev

// 2dog: escape URL delimiters such as # in .NET resource names before fetch interprets them.
const encodeDotnetResourceUrl = (defaultUri, name) => {
	const uriName = encodeURI(name);
	const matchedName = defaultUri.includes(name) ? name : uriName;
	const nameIndex = defaultUri.lastIndexOf(matchedName);
	if (nameIndex < 0) {
		return defaultUri;
	}
	const encodedName = name.split('/').map(encodeURIComponent).join('/');
	return `${defaultUri.slice(0, nameIndex)}${encodedName}${defaultUri.slice(nameIndex + matchedName.length)}`;
};

// 2dog: wrap the .NET runtime module as Godot's Emscripten module.
const Godot = async (moduleConfig) => {
	// 2dog: let .NET configure wasm instantiation for JS imports, exports, and threads.
	delete moduleConfig['instantiateWasm'];

	// Depends on "dotnet.native.wasm" being in place of "godot.wasm".
	const loadPath = moduleConfig['locateFile']('dotnet.native.wasm');
	// Get preloaded wasm.
	let preloadedWasm = moduleConfig['getPreloadedWasm']();

	const perfMark = (name) => {
		if (typeof performance !== 'undefined') {
			performance.mark(name);
		}
	};

	// 2dog: the engine's preloader inflates precompressed binary resources and reports _framework progress.
	// 2dog: leave script resources as URLs for the runtime's import().
	const loadBinaryResource = moduleConfig['godotLoadResource'];

	// dynamic module import.
	perfMark('2dog:dotnet-import');
	const dotnetjs = await import('./_framework/dotnet.js');
	const dotnet = dotnetjs.dotnet;

	dotnet
		// Pass emscripten config.
		.withModuleConfig(moduleConfig)
		.withConfig({
			// 2dog: at least 8 workers, whatever the host asks for: fewer can hang startup on the engine's own threads.
			pthreadPoolInitialSize: Math.max(moduleConfig['emscriptenPoolSize'] || 0, 8),
			// 2dog: enable synchronous JS import and export calls with threads.
			jsThreadBlockingMode: 'ThrowWhenBlockingWait',
		})
		.withResourceLoader((_type, name, _defaultUri, _integrity, _behavior) => {
			if (name === 'dotnet.native.wasm') {
				if (preloadedWasm) {
					// 2dog: pass the preloaded wasm response to the Godot loader.
					const promise = Promise.resolve(preloadedWasm);
					preloadedWasm = null;
					return promise;
				}
				// 2dog: fall back to the resolved wasm path.
				return loadPath;
			}
			const resourceUrl = encodeDotnetResourceUrl(_defaultUri, name);
			if (loadBinaryResource && /\.(wasm|dat|pdb)$/.test(name)) {
				return loadBinaryResource(resourceUrl);
			}
			// 2dog: preserve default resource URLs unless their names need escaping.
			return resourceUrl === _defaultUri ? null : resourceUrl;
		});

	await dotnet.download();
	perfMark('2dog:dotnet-downloaded');
	const { setModuleImports, getAssemblyExports, getConfig, runMain, Module } = await dotnet.create();
	perfMark('2dog:dotnet-created');

	// 2dog: .NET 11 posts `run` to a worker created after startup before it listens, so the thread never starts
	// (dotnet/runtime#136492). Hold a new worker's messages until it has loaded.
	const pthreads = Module['PThread'];
	if (pthreads) {
		const loadWorker = pthreads['loadWasmModuleToWorker'];
		pthreads['loadWasmModuleToWorker'] = (worker) => {
			const loaded = loadWorker(worker);
			const original = Object.getOwnPropertyDescriptor(worker, 'postMessage');
			const post = worker.postMessage.bind(worker);
			const queue = [];
			const restore = () => {
				if (original) {
					Object.defineProperty(worker, 'postMessage', original);
				} else {
					delete worker.postMessage;
				}
			};
			worker.postMessage = (...args) => { queue.push(args); };
			return loaded.then((value) => {
				restore();
				for (const args of queue) {
					post(...args);
				}
				return value;
			}, (err) => {
				restore();
				throw err;
			});
		};
	}

	const dotnetConfig = getConfig();

	if (moduleConfig['godotSharpImports']) {
		const moduleImports = moduleConfig['godotSharpImports'];
		for (const moduleName of Object.keys(moduleImports)) {
			setModuleImports(moduleName, moduleImports[moduleName]);
		}
	}
	Module['getGodotSharpExports'] = getAssemblyExports.bind(null, dotnetConfig.mainAssemblyName);

	// 2dog: provide callMain for Godot when Emscripten omits it.
	Module.callMain = (args) => runMain(dotnetConfig.mainAssemblyName, args);
	return Module;
};

Godot['prepareWorkerWebGPU'] = async (module, canvas) => {
	const worker = Object.values(module['PThread']['pthreads']).find((thread) => thread['info']?.['isDeputy']);
	if (!worker || !canvas.transferControlToOffscreen) {
		throw new Error('The rendering worker or OffscreenCanvas is unavailable.');
	}
	const { port1, port2 } = new MessageChannel();
	const reply = () => new Promise((resolve, reject) => {
		port1.onmessage = ({ data }) => data === true ? resolve() : reject(new Error(data));
		port1.onmessageerror = () => reject(new Error('The WebGPU worker reply could not be read.'));
	});
	let workerFailed;
	const failed = new Promise((resolve, reject) => {
		workerFailed = () => reject(new Error('The WebGPU worker failed.'));
	});
	worker.addEventListener('error', workerFailed);
	try {
		const canvasToken = crypto.randomUUID();
		const canvasSelector = `[data-godot-webgpu="${canvasToken}"]`;
		const ready = reply();
		worker.postMessage({ 'godotWebGPU': port2, 'canvasSelector': canvasSelector }, [port2]);
		await Promise.race([ready, failed]);
		const offscreen = canvas.transferControlToOffscreen();
		// eslint-disable-next-line require-atomic-updates
		module['godotWebGPUSize'] = { width: offscreen.width, height: offscreen.height };
		canvas.setAttribute('data-godot-webgpu', canvasToken);
		// eslint-disable-next-line require-atomic-updates
		module['godotWebGPUCanvasSelector'] = canvasSelector;
		const attached = reply();
		port1.postMessage(offscreen, [offscreen]);
		await Promise.race([attached, failed]);
		const onPageHide = () => worker.postMessage({ 'godotWebGPUDestroy': true });
		globalThis.window?.addEventListener('pagehide', onPageHide, { once: true });
		return () => globalThis.window?.removeEventListener('pagehide', onPageHide);
	} catch (err) {
		port1.postMessage(null);
		throw err;
	} finally {
		worker.removeEventListener('error', workerFailed);
		port1.close();
	}
};

const Features = {
	/**
	 * Check whether WebGL is available. Optionally, specify a particular version of WebGL to check for.
	 *
	 * @param {number=} [majorVersion=1] The major WebGL version to check for.
	 * @returns {boolean} If the given major version of WebGL is available.
	 * @function Engine.isWebGLAvailable
	 */
	isWebGLAvailable: function (majorVersion = 1) {
		try {
			const canvas = /** @type {!HTMLCanvasElement} */ (document.createElement('canvas'));
			return !!canvas.getContext(['webgl', 'webgl2'][majorVersion - 1]);
		} catch (e) { /* Not available */ }
		return false;
	},

	/**
	 * Check whether the Fetch API available and supports streaming responses.
	 *
	 * @returns {boolean} If the Fetch API is available and supports streaming responses.
	 * @function Engine.isFetchAvailable
	 */
	isFetchAvailable: function () {
		return 'fetch' in window && 'Response' in window && 'body' in window.Response.prototype;
	},

	/**
	 * Check whether the engine is running in a Secure Context.
	 *
	 * @returns {boolean} If the engine is running in a Secure Context.
	 * @function Engine.isSecureContext
	 */
	isSecureContext: function () {
		return window['isSecureContext'] === true;
	},

	/**
	 * Check whether the engine is cross origin isolated.
	 * This value is dependent on Cross-Origin-Opener-Policy and Cross-Origin-Embedder-Policy headers sent by the server.
	 *
	 * @returns {boolean} If the engine is running in a Secure Context.
	 * @function Engine.isCrossOriginIsolated
	 */
	isCrossOriginIsolated: function () {
		return window['crossOriginIsolated'] === true;
	},

	/**
	 * Check whether SharedBufferArray is available.
	 *
	 * Most browsers require the page to be running in a secure context, and the
	 * the server to provide specific CORS headers for SharedArrayBuffer to be available.
	 *
	 * @returns {boolean} If SharedArrayBuffer is available.
	 * @function Engine.isSharedArrayBufferAvailable
	 */
	isSharedArrayBufferAvailable: function () {
		return 'SharedArrayBuffer' in window;
	},

	/**
	 * Check whether the AudioContext supports AudioWorkletNodes.
	 *
	 * @returns {boolean} If AudioWorkletNode is available.
	 * @function Engine.isAudioWorkletAvailable
	 */
	isAudioWorkletAvailable: function () {
		return 'AudioContext' in window && 'audioWorklet' in AudioContext.prototype;
	},

	/**
	 * Return an array of missing required features (as string).
	 *
	 * @returns {!Array<string>} A list of human-readable missing features.
	 * @function Engine.getMissingFeatures
	 * @param {{threads: (boolean|undefined), renderingDriver: (string|undefined)}=} supportedFeatures
	 */
	getMissingFeatures: function (supportedFeatures = {}) {
		const {
			// Quotes are needed for the Closure compiler.
			'threads': supportsThreads = true,
			// eslint-disable-next-line no-useless-rename
			'renderingDriver': renderingDriver = new InternalConfig().renderingDriver,
		} = supportedFeatures;

		const missing = [];
		// WebGPU device creation is checked during init; WebGL2 is only needed for Compatibility or fallback.
		const usesWebGPU = renderingDriver === 'webgpu';
		if (!(usesWebGPU && typeof navigator !== 'undefined' && navigator.gpu) && !Features.isWebGLAvailable(2)) {
			missing.push(`${usesWebGPU ? 'WebGPU or WebGL2' : 'WebGL2'} - Check web browser configuration and hardware support`);
		}
		if (!Features.isFetchAvailable()) {
			missing.push('Fetch - Check web browser version');
		}

		if (supportsThreads) {
			if (!Features.isSecureContext()) {
				missing.push('Secure Context - Check web server configuration (use HTTPS)');
			}
			if (!Features.isCrossOriginIsolated()) {
				missing.push('Cross-Origin Isolation - Check that the web server configuration sends the correct headers.');
			}
			if (!Features.isSharedArrayBufferAvailable()) {
				missing.push('SharedArrayBuffer - Check that the web server configuration sends the correct headers.');
			}
		}

		// Audio is normally optional since we have a dummy fallback.
		return missing;
	},
};

const Preloader = /** @constructor */ function () { // eslint-disable-line no-unused-vars
	function getTrackedResponse(response, load_status, onBytes) {
		function onloadprogress(reader, controller) {
			return reader.read().then(function (result) {
				if (load_status.done) {
					return Promise.resolve();
				}
				if (result.value) {
					controller.enqueue(result.value);
					load_status.loaded += result.value.length;
					if (onBytes) {
						onBytes(result.value.length);
					}
				}
				if (!result.done) {
					return onloadprogress(reader, controller);
				}
				load_status.done = true;
				return Promise.resolve();
			});
		}
		const reader = response.body.getReader();
		return new Response(new ReadableStream({
			start: function (controller) {
				onloadprogress(reader, controller).then(function () {
					controller.close();
				}, function (err) {
					controller.error(err);
				});
			},
		}), { headers: response.headers });
	}

	function loadFetch(file, tracker, fileSize, raw, compressedSuffix, onBytes) {
		tracker[file] = {
			total: fileSize || 0,
			loaded: 0,
			done: false,
		};
		function consume(response) {
			const tr = getTrackedResponse(response, tracker[file], onBytes);
			if (raw) {
				return Promise.resolve(tr);
			}
			return tr.arrayBuffer();
		}
		function plain() {
			return fetch(file).then(function (response) {
				if (!response.ok) {
					return Promise.reject(new Error(`Failed loading file '${file}'`));
				}
				return consume(response);
			});
		}
		// 2dog: try precompressed siblings for hosts without HTTP compression; fall back to plain files.
		// 2dog: count inflated bytes to match fileSizes.
		if (compressedSuffix && typeof DecompressionStream !== 'undefined') {
			return bxArchiveFetch(file + compressedSuffix).then(function (response) {
				// 2dog: SPA hosts answer a missing sibling with index.html.
				if (!response.ok || !response.body || (response.headers.get('Content-Type') || '').toLowerCase().startsWith('text/html')) {
					return plain();
				}
				// 2dog: a host that sends Content-Encoding has the browser inflate the body already.
				if (compressedSuffix !== '.gz.bin' && response.headers.get('Content-Encoding')) {
					return consume(response);
				}
				const inflated = consume(new Response(response.body.pipeThrough(new DecompressionStream('gzip'))));
				// 2dog: buffered loads retry the plain file when the body does not inflate; streamed ones report the error.
				if (raw) {
					return inflated;
				}
				return inflated.catch(function () {
					tracker[file].loaded = 0;
					return plain();
				});
			}, plain);
		}
		return plain();
	}

	function retry(func, attempts = 1) {
		function onerror(err) {
			if (attempts <= 1) {
				return Promise.reject(err);
			}
			return new Promise(function (resolve, reject) {
				setTimeout(function () {
					retry(func, attempts - 1).then(resolve).catch(reject);
				}, 1000);
			});
		}
		return func().catch(onerror);
	}

	const DOWNLOAD_ATTEMPTS_MAX = 4;
	const loadingFiles = {};
	const lastProgress = { loaded: 0, total: 0 };
	let progressFunc = null;

	const animateProgress = function () {
		let loaded = 0;
		let total = 0;
		let totalIsValid = true;
		let progressIsFinal = true;

		Object.keys(loadingFiles).forEach(function (file) {
			const stat = loadingFiles[file];
			if (!stat.done) {
				progressIsFinal = false;
			}
			if (!totalIsValid || stat.total === 0) {
				totalIsValid = false;
				total = 0;
			} else {
				total += stat.total;
			}
			loaded += stat.loaded;
		});
		if (loaded !== lastProgress.loaded || total !== lastProgress.total) {
			lastProgress.loaded = loaded;
			lastProgress.total = total;
			if (typeof progressFunc === 'function') {
				progressFunc(loaded, total);
			}
		}
		if (!progressIsFinal) {
			requestAnimationFrame(animateProgress);
		}
	};

	this.animateProgress = animateProgress;

	this.setProgressFunc = function (callback) {
		progressFunc = callback;
	};

	// 2dog: onBytes receives the size of each (inflated) chunk as it arrives.
	this.loadPromise = function (file, fileSize, raw = false, compressedSuffix = '', onBytes = null) {
		return retry(loadFetch.bind(null, file, loadingFiles, fileSize, raw, compressedSuffix, onBytes), DOWNLOAD_ATTEMPTS_MAX);
	};

	this.preloadedFiles = [];
	this.preload = function (pathOrBuffer, destPath, fileSize, compressedSuffix = '') {
		let buffer = null;
		if (typeof pathOrBuffer === 'string') {
			const me = this;
			return this.loadPromise(pathOrBuffer, fileSize, false, compressedSuffix).then(function (buf) {
				me.preloadedFiles.push({
					path: destPath || pathOrBuffer,
					buffer: buf,
				});
				return Promise.resolve();
			});
		} else if (pathOrBuffer instanceof ArrayBuffer) {
			buffer = new Uint8Array(pathOrBuffer);
		} else if (ArrayBuffer.isView(pathOrBuffer)) {
			buffer = new Uint8Array(pathOrBuffer.buffer);
		}
		if (buffer) {
			this.preloadedFiles.push({
				path: destPath,
				buffer: pathOrBuffer,
			});
			return Promise.resolve();
		}
		return Promise.reject(new Error('Invalid object for preloading'));
	};
};

/**
 * An object used to configure the Engine instance based on godot export options, and to override those in custom HTML
 * templates if needed.
 *
 * @header Engine configuration
 * @summary The Engine configuration object. This is just a typedef, create it like a regular object, e.g.:
 *
 * ``const MyConfig = { executable: 'godot', unloadAfterInit: false }``
 *
 * @typedef {!Object} EngineConfig
 */
const EngineConfig = {}; // eslint-disable-line no-unused-vars

/**
 * @struct
 * @constructor
 * @param {?EngineConfig} initConfig
 * @ignore
 */
const InternalConfig = function (initConfig) { // eslint-disable-line no-unused-vars
	const cfg = /** @lends {InternalConfig.prototype} */ {
		/**
		 * Whether to unload the engine automatically after the instance is initialized.
		 *
		 * @export
		 * @memberof EngineConfig
		 * @default
		 * @type {boolean}
		 */
		unloadAfterInit: true,
		/**
		 * The HTML DOM Canvas object to use.
		 *
		 * By default, the first canvas element in the document will be used is none is specified.
		 *
		 * @export
		 * @memberof EngineConfig
		 * @default
		 * @type {?HTMLCanvasElement}
		 */
		canvas: null,
		/**
		 * The name of the WASM file without the extension. (Set by Godot Editor export process).
		 *
		 * @export
		 * @memberof EngineConfig
		 * @default
		 * @type {string}
		 */
		executable: '',
		/**
		 * An alternative name for the game pck to load. The executable name is used otherwise.
		 *
		 * @export
		 * @memberof EngineConfig
		 * @default
		 * @type {?string}
		 */
		mainPack: null,
		/**
		 * Specify a language code to select the proper localization for the game.
		 *
		 * The browser locale will be used if none is specified. See complete list of
		 * :ref:`supported locales <doc_locales>`.
		 *
		 * @export
		 * @memberof EngineConfig
		 * @type {?string}
		 * @default
		 */
		locale: null,
		/**
		 * The canvas resize policy determines how the canvas should be resized by Godot.
		 *
		 * ``0`` means Godot won't do any resizing. This is useful if you want to control the canvas size from
		 * JavaScript code in your template.
		 *
		 * ``1`` means Godot will resize the canvas on start, and when changing window size via engine functions.
		 *
		 * ``2`` means Godot will adapt the canvas size to match the whole browser window.
		 *
		 * @export
		 * @memberof EngineConfig
		 * @type {number}
		 * @default
		 */
		canvasResizePolicy: 2,
		/**
		 * The arguments to be passed as command line arguments on startup.
		 *
		 * See :ref:`command line tutorial <doc_command_line_tutorial>`.
		 *
		 * **Note**: :js:meth:`startGame <Engine.prototype.startGame>` will always add the ``--main-pack`` argument.
		 *
		 * @export
		 * @memberof EngineConfig
		 * @type {!Array<string>}
		 * @default
		 */
		args: [],
		/**
		 * When enabled, the game canvas will automatically grab the focus when the engine starts.
		 *
		 * @export
		 * @memberof EngineConfig
		 * @type {boolean}
		 * @default
		 */
		focusCanvas: true,
		/**
		 * When enabled, this will turn on experimental virtual keyboard support on mobile.
		 *
		 * @export
		 * @memberof EngineConfig
		 * @type {boolean}
		 * @default
		 */
		experimentalVK: false,
		/**
		 * The progressive web app service worker to install.
		 *
		 * @export
		 * @memberof EngineConfig
		 * @default
		 * @type {string}
		 */
		serviceWorker: '',
		/**
		 * @ignore
		 * @export
		 * @type {!Array<string>}
		 */
		persistentPaths: ['/userfs'],
		/**
		 * @ignore
		 * @export
		 * @type {!Array<string>}
		 */
		gdextensionLibs: [],
		/**
		 * The rendering driver to use. Set by Godot export based on project settings.
		 *
		 * ``'webgpu'`` will automatically request a WebGPU device before engine init.
		 * If the browser cannot provide a device, startup falls back to WebGL 2.0
		 * with the Compatibility renderer. Builds without WebGPU support still reject it.
		 *
		 * ``'opengl3'`` (or empty) uses WebGL 2.0.
		 *
		 * @export
		 * @memberof EngineConfig
		 * @default
		 * @type {string}
		 */
		renderingDriver: 'opengl3',
		/**
		 * A pre-initialized WebGPU device to pass to the Emscripten module.
		 * Required for WebGPU rendering. Must be set before engine init.
		 * If not provided and ``renderingDriver`` is ``'webgpu'``, one will be
		 * requested automatically.
		 *
		 * @export
		 * @memberof EngineConfig
		 * @default
		 * @type {?GPUDevice}
		 */
		preinitializedWebGPUDevice: null,
		/**
		 * @ignore
		 * @export
		 * @type {!Object<string, number>}
		 */
		fileSizes: {},
		/**
		 * @ignore
		 * @export
		 * @type {number}
		 */
		emscriptenPoolSize: 8,
		/**
		 * @ignore
		 * @export
		 * @type {number}
		 */
		godotPoolSize: 4,
		/**
		 * A MessagePort used to send debug messages when using protocol messageport://
		 * @export
		 * @memberof EngineConfig
		 * @default
		 * @type {?MessagePort}
		 */
		debugPort: null,
		/**
		 * The Process ID assigned to this instance (useful for debugging).
		 * @memberof EngineConfig
		 * @export
		 * @default
		 * @type {number}
		 */
		pid: 0,
		/**
		 * Pass imports to dotnet.setModuleImports(key, value).
		 *
		 * @export
		 * @memberof EngineConfig
		 * @type {?Object}
		 * @default
		 */
		dotnetModuleImports: null,
		// 2dog: try precompressed siblings such as .gz and inflate them in-page; fall back to plain files.
		/**
		 * @export
		 * @memberof EngineConfig
		 * @type {string}
		 * @default
		 */
		precompressedSuffix: '',
		// 2dog: report cumulative .NET _framework download bytes separately from onProgress.
		/**
		 * @export
		 * @memberof EngineConfig
		 * @type {?function(number)}
		 * @default
		 */
		onDotnetProgress: null,
		/**
		 * A callback function for handling Godot's ``OS.execute`` calls.
		 *
		 * This is for example used in the Web Editor template to switch between Project Manager and editor, and for running the game.
		 *
		 * @callback EngineConfig.onExecute
		 * @param {string} path The path that Godot's wants executed.
		 * @param {!Array<string>} args The arguments of the "command" to execute.
		 */
		/**
		 * @ignore
		 * @export
		 * @type {?function(string, !Array<string>):?number}
		 */
		onExecute: null,
		/**
		 * A callback function for handling Godot's ``OS.kill`` calls.
		 *
		 * This is for example used in the Web Editor template to forcefully terminate a running game instance.
		 *
		 * @callback EngineConfig.onTerminatePID
		 * @param {number} pid The Process ID to terminate.
		 */
		/**
		 * @ignore
		 * @export
		 * @type {?function(number)}
		 */
		onTerminatePID: null,
		/**
		 * A callback function for being notified when the Godot instance quits.
		 *
		 * **Note**: This function will not be called if the engine crashes or become unresponsive.
		 *
		 * @callback EngineConfig.onExit
		 * @param {number} status_code The status code returned by Godot on exit.
		 */
		/**
		 * @ignore
		 * @export
		 * @type {?function(number)}
		 */
		onExit: null,
		/**
		 * A callback function for displaying download progress.
		 *
		 * The function is called once per frame while downloading files, so the usage of ``requestAnimationFrame()``
		 * is not necessary.
		 *
		 * If the callback function receives a total amount of bytes as 0, this means that it is impossible to calculate.
		 * Possible reasons include:
		 *
		 * -  Files are delivered with server-side chunked compression
		 * -  Files are delivered with server-side compression on Chromium
		 * -  Not all file downloads have started yet (usually on servers without multi-threading)
		 *
		 * @callback EngineConfig.onProgress
		 * @param {number} current The current amount of downloaded bytes so far.
		 * @param {number} total The total amount of bytes to be downloaded.
		 */
		/**
		 * @ignore
		 * @export
		 * @type {?function(number, number)}
		 */
		onProgress: null,
		/**
		 * A callback function for handling the standard output stream. This method should usually only be used in debug pages.
		 *
		 * By default, ``console.log()`` is used.
		 *
		 * @callback EngineConfig.onPrint
		 * @param {...*} [var_args] A variadic number of arguments to be printed.
		 */
		/**
		 * @ignore
		 * @export
		 * @type {?function(...*)}
		 */
		onPrint: function () {
			console.log.apply(console, Array.from(arguments)); // eslint-disable-line no-console
		},
		/**
		 * A callback function for handling the standard error stream. This method should usually only be used in debug pages.
		 *
		 * By default, ``console.error()`` is used.
		 *
		 * @callback EngineConfig.onPrintError
		 * @param {...*} [var_args] A variadic number of arguments to be printed as errors.
		*/
		/**
		 * @ignore
		 * @export
		 * @type {?function(...*)}
		 */
		onPrintError: function (var_args) {
			console.error.apply(console, Array.from(arguments)); // eslint-disable-line no-console
		},
	};

	/**
	 * @ignore
	 * @constructor
	 * @struct
	 * @param {?EngineConfig} opts
	 */
	function Config(opts) {
		this.update(opts);
	}

	Config.prototype = cfg;

	/**
	 * @ignore
	 * @param {?EngineConfig} opts
	 */
	Config.prototype.update = function (opts) {
		const config = opts || {};
		const me = this;
		Object.keys(cfg).forEach((key) => {
			/**
			 * @ignore
			 * @suppress {checkTypes}
			 */
			me[key] = typeof (config[key]) === 'undefined' ? me[key] : config[key];
		});
	};

	/**
	 * @ignore
	 * @param {string} loadPath
	 * @param {!Response} response
	 * @return {!Object}
	 */
	Config.prototype.getModuleConfig = function (loadPath, response) {
		const dirPath = loadPath.slice(0, loadPath.lastIndexOf('/') + 1);

		let r = response;
		const gdext = this.gdextensionLibs;
		// 2dog: .NET binaries load like the engine's own files (precompressed siblings, HTML fallback, progress).
		let loadDotnetResource = null;
		if (this.precompressedSuffix || this.onDotnetProgress) {
			const preloader = new Preloader();
			const suffix = this.precompressedSuffix;
			const onProgress = this.onDotnetProgress;
			let loaded = 0;
			const onBytes = onProgress
				? function (count) {
					loaded += count;
					onProgress(loaded);
				}
				: null;
			loadDotnetResource = function (url) {
				return preloader.loadPromise(url, 0, true, suffix, onBytes);
			};
		}
		return {
			'print': this.onPrint,
			'printErr': this.onPrintError,
			'thisProgram': this.executable,
			'noExitRuntime': false,
			'dynamicLibraries': [`${loadPath}.side.wasm`].concat(this.gdextensionLibs),
			'emscriptenPoolSize': this.emscriptenPoolSize,
			// WebGPU: pass pre-initialized device if provided (for emscripten_webgpu_get_device()).
			...(this.preinitializedWebGPUDevice ? { 'preinitializedWebGPUDevice': this.preinitializedWebGPUDevice } : {}),
			'instantiateWasm': function (imports, onSuccess) {
				function done(result) {
					onSuccess(result['instance'], result['module']);
				}
				if (typeof (WebAssembly.instantiateStreaming) !== 'undefined') {
					WebAssembly.instantiateStreaming(Promise.resolve(r), imports).then(done);
				} else {
					r.arrayBuffer().then(function (buffer) {
						WebAssembly.instantiate(buffer, imports).then(done);
					});
				}
				r = null;
				return {};
			},
			'locateFile': function (path) {
				if (path.startsWith('godot.')) {
					if (path.endsWith('.audio.worklet.js')) {
						return `${loadPath}.audio.worklet.js`;
					} else if (path.endsWith('.audio.position.worklet.js')) {
						return `${loadPath}.audio.position.worklet.js`;
					} else if (path.endsWith('.js')) {
						return `${loadPath}.js`;
					} else if (path in gdext) {
						return path;
					} else if (path.endsWith('.side.wasm')) {
						return `${loadPath}.side.wasm`;
					} else if (path.endsWith('.wasm')) {
						return `${loadPath}.wasm`;
					}
				}
				if (path.startsWith('dotnet.')) {
					if (path === 'dotnet.native.wasm') {
						return `${loadPath}.wasm`;
					}
					return `${dirPath}_framework/${path}`;
				}
				return path;
			},
			'getPreloadedWasm': function () {
				const tempResponse = r;
				r = null;
				return tempResponse;
			},
			'godotSharpImports': this.dotnetModuleImports,
			'godotLoadResource': loadDotnetResource,
		};
	};

	/**
	 * @ignore
	 * @param {function()} cleanup
	 * @return {!Object}
	 */
	Config.prototype.getGodotConfig = function (cleanup) {
		// Try to find a canvas
		if (!(this.canvas instanceof HTMLCanvasElement)) {
			const nodes = document.getElementsByTagName('canvas');
			if (nodes.length && nodes[0] instanceof HTMLCanvasElement) {
				const first = nodes[0];
				this.canvas = /** @type {!HTMLCanvasElement} */ (first);
			}
			if (!this.canvas) {
				throw new Error('No canvas found in page');
			}
		}
		// Canvas can grab focus on click, or key events won't work.
		if (this.canvas.tabIndex < 0) {
			this.canvas.tabIndex = 0;
		}

		// Browser locale, or custom one if defined.
		let locale = this.locale;
		if (!locale) {
			locale = navigator.languages ? navigator.languages[0] : navigator.language;
			locale = locale.split('.')[0];
		}
		locale = locale.replace('-', '_');
		const onExit = this.onExit;

		// Godot configuration.
		return {
			'pid': this.pid,
			'canvas': this.canvas,
			'canvasResizePolicy': this.canvasResizePolicy,
			'locale': locale,
			'virtualKeyboard': this.experimentalVK,
			'godotPoolSize': this.godotPoolSize,
			'focusCanvas': this.focusCanvas,
			'debugPort': this.debugPort,
			'onExecute': this.onExecute,
			'onTerminatePID': this.onTerminatePID,
			'onExit': function (p_code) {
				cleanup(); // We always need to call the cleanup callback to free memory.
				if (typeof (onExit) === 'function') {
					onExit(p_code);
				}
			},
		};
	};
	return new Config(initConfig);
};

// Two-sum as in scene_forward_*.glsl with DOUBLE_PRECISION_OPAQUE; keep in sync with the native check in
// rendering_device_driver_webgpu.cpp. Inputs are read at runtime so no compiler can fold them as constants.
const GODOT_DOUBLE_PRECISION_TEST_WGSL = `
@group(0) @binding(0) var<storage, read_write> data: array<f32, 7>;
fn opaque(x: f32) -> f32 { return bitcast<f32>(bitcast<u32>(x) | bitcast<u32>(data[4])); }
fn quick_two_sum(a: f32, b: f32, p: ptr<function, f32>) -> f32 { let s = opaque(a + b); *p = b - opaque(s - a); return s; }
fn two_sum(a: f32, b: f32, p: ptr<function, f32>) -> f32 {
	let s = opaque(a + b);
	let v = opaque(s - a);
	*p = opaque(a - opaque(s - v)) + opaque(b - v);
	return s;
}
@compute @workgroup_size(1) fn main() {
	var se: f32;
	var te: f32;
	var p: f32;
	var s = two_sum(data[0], data[2], &se);
	let t = two_sum(data[1], data[3], &te);
	se += t;
	s = quick_two_sum(s, se, &se);
	se += te;
	data[5] = quick_two_sum(s, se, &p);
	data[6] = p;
}`;
const GODOT_DOUBLE_PRECISION_TEST_INPUT = [1e7, 0.25, 0.3, 0.0078125, 0];
const GODOT_DOUBLE_PRECISION_TEST_ERROR = 'WebGPU on this adapter failed the double-precision self-test (its shader '
	+ 'compiler drops two-sum error terms). Use another rendering driver or a single-precision runtime.';

function godotCheckDoublePrecision(device) {
	const input = new Float32Array(GODOT_DOUBLE_PRECISION_TEST_INPUT.concat([0, 0]));
	const storage = device.createBuffer({ size: input.byteLength, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST });
	const readback = device.createBuffer({ size: input.byteLength, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST });
	device.queue.writeBuffer(storage, 0, input);
	const pipeline = device.createComputePipeline({
		layout: 'auto',
		compute: { module: device.createShaderModule({ code: GODOT_DOUBLE_PRECISION_TEST_WGSL }), entryPoint: 'main' },
	});
	const encoder = device.createCommandEncoder();
	const pass = encoder.beginComputePass();
	pass.setPipeline(pipeline);
	pass.setBindGroup(0, device.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries: [{ binding: 0, resource: { buffer: storage } }] }));
	pass.dispatchWorkgroups(1);
	pass.end();
	encoder.copyBufferToBuffer(storage, 0, readback, 0, input.byteLength);
	device.queue.submit([encoder.finish()]);
	return readback.mapAsync(GPUMapMode.READ).then(function () {
		const output = new Float32Array(readback.getMappedRange());
		// A folded compiler drops the 0.3 that does not fit next to 1e7; a working one keeps the sum to ~1e-9.
		const error = output[5] + output[6] - (input[0] + input[1] + input[2] + input[3]);
		readback.unmap();
		readback.destroy();
		storage.destroy();
		if (!(Math.abs(error) < 1e-3)) {
			throw new Error(GODOT_DOUBLE_PRECISION_TEST_ERROR);
		}
	});
}

function godotRequestWebGPUDevice(adapterOptions, deviceDescriptor, doublePrecision) { // eslint-disable-line no-unused-vars
	if (typeof navigator === 'undefined' || !navigator.gpu) {
		return Promise.reject(new Error(
			'WebGPU is not supported in this browser.\n'
			+ 'Try using a recent version of Chrome, Edge, or Firefox.'
		));
	}
	return navigator.gpu.requestAdapter(adapterOptions || {
		powerPreference: 'high-performance',
	}).then(function (adapter) {
		if (!adapter) {
			return Promise.reject(new Error(
				'WebGPU adapter not found. Your GPU may not support WebGPU.'
			));
		}
		const desc = { ...deviceDescriptor };
		// Keep in sync with the native list in rendering_context_driver_webgpu_native.cpp.
		// Without the compression features, compressed textures are decompressed to RGBA8 on the CPU.
		const optionalFeatures = [
			'depth32float-stencil8',
			'float32-filterable',
			'float32-blendable',
			'texture-formats-tier1',
			'texture-formats-tier2',
			'rg11b10ufloat-renderable',
			'clip-distances',
			'dual-source-blending',
			'indirect-first-instance',
			'texture-compression-bc',
			'texture-compression-etc2',
			'texture-compression-astc',
		];
		const callerFeatures = Array.from(desc.requiredFeatures || []);
		desc.requiredFeatures = callerFeatures.concat(
			optionalFeatures.filter((feature) => adapter.features.has(feature) && !callerFeatures.includes(feature))
		);
		// Like the native backend, request every limit the adapter supports, preserving caller overrides.
		const limits = {};
		for (const key in adapter.limits) {
			if (adapter.limits[key] !== undefined) {
				limits[key] = adapter.limits[key];
			}
		}
		if (desc.requiredLimits) {
			for (const key of Object.keys(desc.requiredLimits)) {
				if (desc.requiredLimits[key] !== undefined) {
					limits[key] = desc.requiredLimits[key];
				}
			}
		}
		desc.requiredLimits = limits;
		return adapter.requestDevice(desc).then(function (device) {
			const adapterInfo = adapter.info || {};
			device['godotAdapterInfo'] = adapterInfo;
			const parts = [adapterInfo.vendor, adapterInfo.architecture, adapterInfo.device, adapterInfo.description].filter(Boolean);
			if (adapter.isFallbackAdapter || adapterInfo.isFallbackAdapter) {
				parts.push('fallback');
			}
			console.info(`[Godot] WebGPU adapter: ${parts.length ? parts.join(' / ') : 'unknown'}`); // eslint-disable-line no-console
			const hasWindowEvents = typeof window !== 'undefined' && typeof window.addEventListener === 'function';
			const onPageHide = function () {
				if (typeof device.destroy === 'function') {
					device.destroy();
				}
			};
			const removePageHide = function () {
				if (hasWindowEvents && typeof window.removeEventListener === 'function') {
					window.removeEventListener('pagehide', onPageHide);
				}
			};
			// Monitor device loss (non-blocking — just log) and drop the pagehide listener.
			device.lost.then(function (info) {
				removePageHide();
				const reason = info.reason || 'unknown';
				const msg = info.message || '';
				console.error(`[Godot] WebGPU device lost (reason: ${reason}): ${msg}`); // eslint-disable-line no-console
			});
			device.addEventListener('uncapturederror', function (event) {
				// Include the full error message — `event.error` alone only
				// serializes to the constructor name ("GPUValidationError"),
				// hiding the detail. `.message` contains the Dawn error text.
				const err = event.error;
				const kind = (err && err.constructor && err.constructor.name) || 'UnknownError';
				const msg = (err && err.message) ? err.message : String(err);
				console.error(`[Godot] WebGPU uncaptured error: ${kind}: ${msg}`); // eslint-disable-line no-console
			});
			if (hasWindowEvents) {
				window.addEventListener('pagehide', onPageHide, { once: true });
			}
			if (!doublePrecision) {
				return device;
			}
			return Promise.resolve().then(function () {
				return godotCheckDoublePrecision(device);
			}).then(function () {
				return device;
			}, function (err) {
				removePageHide();
				device.destroy();
				throw err;
			});
		});
	});
}

/**
 * Forces the WebGL 2 Compatibility renderer, dropping earlier renderer arguments but keeping user args after `--`.
 * @ignore
 * @param {!Array<string>} args
 * @return {!Array<string>}
 */
function webgpuFallbackArgs(args) {
	const kept = [];
	for (let i = 0; i < args.length; i++) {
		if (args[i] === '--' || args[i] === '++') {
			kept.push.apply(kept, args.slice(i));
			break;
		}
		if (args[i] === '--rendering-driver' || args[i] === '--rendering-method') {
			i++;
		} else {
			kept.push(args[i]);
		}
	}
	return ['--rendering-driver', 'opengl3', '--rendering-method', 'gl_compatibility'].concat(kept);
}

/**
 * Projects exported for the Web expose the :js:class:`Engine` class to the JavaScript environment, that allows
 * fine control over the engine's start-up process.
 *
 * This API is built in an asynchronous manner and requires basic understanding
 * of `Promises <https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises>`__.
 *
 * @module Engine
 * @header Web export JavaScript reference
 */
const Engine = (function () {
	const webgpuUnavailableReason = "";
	const doublePrecision = false;
	const workerWebGPU = true && typeof Godot['prepareWorkerWebGPU'] === 'function';
	const preloader = new Preloader();

	let loadPromise = null;
	let loadPath = '';
	let initPromise = null;

	/**
	 * @classdesc The ``Engine`` class provides methods for loading and starting exported projects on the Web. For default export
	 * settings, this is already part of the exported HTML page. To understand practical use of the ``Engine`` class,
	 * see :ref:`Custom HTML page for Web export <doc_customizing_html5_shell>`.
	 *
	 * @description Create a new Engine instance with the given configuration.
	 *
	 * @global
	 * @constructor
	 * @param {?EngineConfig} initConfig The initial config for this instance.
	 */
	function Engine(initConfig) { // eslint-disable-line no-shadow
		this.config = new InternalConfig(initConfig);
		this.rtenv = null;
	}

	/**
	 * Load the engine from the specified base path.
	 *
	 * @export
	 * @param {string} basePath Base path of the engine to load.
	 * @param {number=} [size=0] The file size if known.
	 * @return {!Promise} A Promise that resolves once the engine is loaded.
	 *
	 * @function Engine.load
	 */
	Engine.load = function (basePath, size, compressedSuffix) {
		if (loadPromise == null) {
			loadPath = basePath;
			if (typeof performance !== 'undefined') {
				performance.mark('2dog:wasm-fetch');
			}
			loadPromise = preloader.loadPromise(`${loadPath}.wasm`, size, true, compressedSuffix || '');
			requestAnimationFrame(preloader.animateProgress);
		}
		return loadPromise;
	};

	/**
	 * Unload the engine to free memory.
	 *
	 * This method will be called automatically depending on the configuration. See :js:attr:`unloadAfterInit`.
	 *
	 * @export
	 * @function Engine.unload
	 */
	Engine.unload = function () {
		loadPromise = null;
	};

	function selectArgsDriver(config) {
		const args = config.args;
		for (let i = 0; i + 1 < args.length; i++) {
			if (args[i] === '--' || args[i] === '++') {
				break;
			}
			if (args[i] === '--rendering-driver') {
				config.renderingDriver = args[++i];
			}
		}
	}

	/**
	 * Safe Engine constructor, creates a new prototype for every new instance to avoid prototype pollution.
	 * @ignore
	 * @constructor
	 */
	function SafeEngine(initConfig) {
		let webgpuFallback = false;
		const proto = /** @lends Engine.prototype */ {
			/**
			 * Initialize the engine instance. Optionally, pass the base path to the engine to load it,
			 * if it hasn't been loaded yet. See :js:meth:`Engine.load`.
			 *
			 * @export
			 * @param {string=} basePath Base path of the engine to load.
			 * @return {!Promise} A Promise that resolves once the engine is loaded and initialized.
			 */
			init: function (basePath) {
				if (initPromise) {
					return initPromise;
				}
				selectArgsDriver(this.config);
				if (this.config.renderingDriver === 'webgpu' && webgpuUnavailableReason) {
					return Promise.reject(new Error(webgpuUnavailableReason));
				}
				if (loadPromise == null) {
					if (!basePath) {
						initPromise = Promise.reject(new Error('A base path must be provided when calling `init` and the engine is not loaded.'));
						return initPromise;
					}
					Engine.load(basePath, this.config.fileSizes[`${basePath}.wasm`], this.config.precompressedSuffix);
				}
				const me = this;
				function doInit(promise) {
					// Care! Promise chaining is bogus with old emscripten versions.
					// This caused a regression with the Mono build (which uses an older emscripten version).
					// Make sure to test that when refactoring.
					return new Promise(function (resolve, reject) {
						promise.then(function (response) {
							const cloned = new Response(response.clone().body, { 'headers': [['content-type', 'application/wasm']] });
							Godot(me.config.getModuleConfig(loadPath, cloned)).then(function (module) {
								if (typeof performance !== 'undefined') {
									performance.mark('2dog:runtime-created');
								}
								const paths = me.config.persistentPaths;
								module['initFS'](paths).then(function (err) {
									if (typeof performance !== 'undefined') {
										performance.mark('2dog:fs-ready');
									}
									me.rtenv = module;
									if (me.config.unloadAfterInit) {
										Engine.unload();
									}
									resolve();
								});
							});
						});
					});
				}
				preloader.setProgressFunc(this.config.onProgress);
				if (me.config.renderingDriver === 'webgpu' && !me.config.preinitializedWebGPUDevice && !workerWebGPU) {
					initPromise = Engine.requestWebGPUDevice().then(function (device) {
						me.config.preinitializedWebGPUDevice = device;
						return doInit(loadPromise);
					}, function (err) {
						console.warn('WebGPU device unavailable; falling back to WebGL 2 Compatibility.', err); // eslint-disable-line no-console
						webgpuFallback = true;
						me.config.renderingDriver = 'opengl3';
						return doInit(loadPromise);
					});
				} else {
					initPromise = doInit(loadPromise);
				}
				return initPromise;
			},

			/**
			 * Load a file so it is available in the instance's file system once it runs. Must be called **before** starting the
			 * instance.
			 *
			 * If not provided, the ``path`` is derived from the URL of the loaded file.
			 *
			 * @param {string|!ArrayBuffer} file The file to preload.
			 *
			 * If a ``string`` the file will be loaded from that path.
			 *
			 * If an ``ArrayBuffer`` or a view on one, the buffer will used as the content of the file.
			 *
			 * @export
			 * @param {string=} path Path by which the file will be accessible. Required, if ``file`` is not a string.
			 * @return {!Promise} A Promise that resolves once the file is loaded.
			 */
			preloadFile: function (file, path) {
				const size = typeof (file) == 'string' ? this.config.fileSizes[file] : 0;
				return preloader.preload(file, path, size, this.config.precompressedSuffix);
			},

			/**
			 * Start the engine instance using the given override configuration (if any).
			 * :js:meth:`startGame <Engine.prototype.startGame>` can be used in typical cases instead.
			 *
			 * This will initialize the instance if it is not initialized. For manual initialization, see :js:meth:`init <Engine.prototype.init>`.
			 * The engine must be loaded beforehand.
			 *
			 * Fails if a canvas cannot be found on the page, or not specified in the configuration.
			 *
			 * @export
			 * @param {?EngineConfig} override An optional configuration override.
			 * @return {!Promise} A Promise that resolves once the engine started.
			 */
			start: function (override) {
				this.config.update(override);
				const me = this;
				let releaseWorkerWebGPU;
				return me.init().then(async function () {
					if (!me.rtenv) {
						return Promise.reject(new Error('The engine must be initialized before it can be started'));
					}
					selectArgsDriver(me.config);
					// 2dog: the device must exist before the runtime is created, so a late override cannot add one.
					if (me.config.renderingDriver === 'webgpu' && !workerWebGPU && !webgpuFallback && !me.config.preinitializedWebGPUDevice) {
						return Promise.reject(new Error('WebGPU must be selected before init; set renderingDriver in the Engine constructor.'));
					}
					const config = me.config.getGodotConfig(function () {
						releaseWorkerWebGPU?.();
						me.rtenv = null;
					});
					if (workerWebGPU && me.config.renderingDriver === 'webgpu' && !me.config.preinitializedWebGPUDevice) {
						try {
							releaseWorkerWebGPU = await Godot['prepareWorkerWebGPU'](me.rtenv, config['canvas']);
						} catch (err) {
							if (me.rtenv['godotWebGPUSize']) {
								throw err;
							}
							console.warn('WebGPU device unavailable; falling back to WebGL 2 Compatibility.', err); // eslint-disable-line no-console
							me.config.renderingDriver = 'opengl3';
							// eslint-disable-next-line require-atomic-updates
							webgpuFallback = true;
						}
					}
					if (webgpuFallback) {
						// Apply after start overrides too (e.g. the separate init/preload/start path).
						me.config.args = webgpuFallbackArgs(me.config.args);
					}
					// Godot configuration.
					me.rtenv['initConfig'](config);

					// Preload GDExtension libraries.
					if (me.config.gdextensionLibs.length > 0 && !me.rtenv['loadDynamicLibrary']) {
						return Promise.reject(new Error('GDExtension libraries are not supported by this engine version. '
							+ 'Enable "Extensions Support" for your export preset and/or build your custom template with "dlink_enabled=yes".'));
					}
					return new Promise(function (resolve, reject) {
						for (const file of preloader.preloadedFiles) {
							me.rtenv['copyToFS'](file.path, file.buffer);
						}
						preloader.preloadedFiles.length = 0; // Clear memory

						// 2dog: support custom asynchronous callMain implementations.
						if (typeof performance !== 'undefined') {
							performance.mark('2dog:call-main');
						}
						Promise.resolve().then(function () {
							return me.rtenv['callMain'](me.config.args);
						}).then(function () {
							initPromise = null;
							me.installServiceWorker();
							resolve();
						}, function (err) {
							initPromise = null;
							reject(err);
						});
					});
				}).catch(function (err) {
					releaseWorkerWebGPU?.();
					throw err;
				});
			},

			/**
			 * Start the game instance using the given configuration override (if any).
			 *
			 * This will initialize the instance if it is not initialized. For manual initialization, see :js:meth:`init <Engine.prototype.init>`.
			 *
			 * This will load the engine if it is not loaded, and preload the main pck.
			 *
			 * This method expects the initial config (or the override) to have both the :js:attr:`executable` and :js:attr:`mainPack`
			 * properties set (normally done by the editor during export).
			 *
			 * @export
			 * @param {?EngineConfig} override An optional configuration override.
			 * @return {!Promise} A Promise that resolves once the game started.
			 */
			startGame: function (override) {
				this.config.update(override);
				// Add main-pack argument.
				const exe = this.config.executable;
				const pack = this.config.mainPack || `${exe}.pck`;
				this.config.args = ['--main-pack', pack].concat(this.config.args);
				// Start and init with execName as loadPath if not inited.
				const me = this;

				return Promise.all([
					me.init(exe),
					me.preloadFile(pack, pack),
				]).then(function () {
					return me.start.apply(me);
				});
			},

			/**
			 * Create a file at the specified ``path`` with the passed as ``buffer`` in the instance's file system.
			 *
			 * @export
			 * @param {string} path The location where the file will be created.
			 * @param {!ArrayBuffer} buffer The content of the file.
			 */
			copyToFS: function (path, buffer) {
				if (this.rtenv == null) {
					throw new Error('Engine must be inited before copying files');
				}
				this.rtenv['copyToFS'](path, buffer);
			},

			/**
			 * Request that the current instance quit.
			 *
			 * This is akin the user pressing the close button in the window manager, and will
			 * have no effect if the engine has crashed, or is stuck in a loop.
			 *
			 * @export
			 */
			requestQuit: function () {
				if (this.rtenv) {
					this.rtenv['request_quit']();
				}
			},

			/**
			 * Forcibly exit the current instance.
			 *
			 * This is akin to terminating the process on a regular OS, and *may* be able to terminate
			 * the engine and free resources even if the engine has crashed, or is stuck in a loop.
			 *
			 * @export
			 */
			forceQuit: function () {
				if (this.rtenv) {
					this.rtenv['force_quit']();
				}
			},

			/**
			 * Editor-Only.
			 *
			 * Adds a new EditorDebuggerSession connected via the given port.
			 *
			 * @export
			 * @param {!MessagePort} port The port used for the debugger session.
			 */
			addDebuggerSession: function (port) {
				if (this.rtenv) {
					this.rtenv['add_debugger_session'](port);
				}
			},

			/**
			 * Install the progressive-web app service worker.
			 *
			 * @export
			 * @return {!Promise} The service worker registration promise.
			 */
			installServiceWorker: function () {
				if (this.config.serviceWorker && 'serviceWorker' in navigator) {
					try {
						return navigator.serviceWorker.register(this.config.serviceWorker);
					} catch (e) {
						return Promise.reject(e);
					}
				}
				return Promise.resolve();
			},

			/**
			 * Get [JsExport] methods.
			 *
			 * @export
			 * @returns {Promise} The exports promise.
			 */
			getDotnetExports: function () {
				if (this.rtenv && this.rtenv['getGodotSharpExports']) {
					return this.rtenv['getGodotSharpExports']();
				}
				return Promise.resolve();
			},
		};

		Engine.prototype = proto;
		return new Engine(initConfig);
	}

	/**
	 * Request a WebGPU device from the browser. Returns a Promise that resolves
	 * to a ``GPUDevice``, or rejects if WebGPU is not available.
	 *
	 * This is called automatically by :js:meth:`startGame <Engine.prototype.startGame>`
	 * when ``renderingDriver`` is ``'webgpu'``.
	 *
	 * @param {Object=} adapterOptions Optional ``GPURequestAdapterOptions``.
	 * @param {Object=} deviceDescriptor Optional ``GPUDeviceDescriptor``.
	 * @returns {Promise<GPUDevice>} A promise resolving to the GPU device.
	 *
	 * @function Engine.requestWebGPUDevice
	 */
	Engine.requestWebGPUDevice = function (adapterOptions, deviceDescriptor) {
		if (webgpuUnavailableReason) {
			return Promise.reject(new Error(webgpuUnavailableReason));
		}
		return godotRequestWebGPUDevice(adapterOptions, deviceDescriptor, doublePrecision);
	};

	// Closure compiler exported static methods.
	SafeEngine['load'] = Engine.load;
	SafeEngine['unload'] = Engine.unload;
	SafeEngine['requestWebGPUDevice'] = Engine.requestWebGPUDevice;

	// Feature-detection utilities.
	SafeEngine['isWebGLAvailable'] = Features.isWebGLAvailable;
	SafeEngine['isFetchAvailable'] = Features.isFetchAvailable;
	SafeEngine['isSecureContext'] = Features.isSecureContext;
	SafeEngine['isCrossOriginIsolated'] = Features.isCrossOriginIsolated;
	SafeEngine['isSharedArrayBufferAvailable'] = Features.isSharedArrayBufferAvailable;
	SafeEngine['isAudioWorkletAvailable'] = Features.isAudioWorkletAvailable;
	SafeEngine['getMissingFeatures'] = Features.getMissingFeatures;

	// 2dog: this engine dispatches a '2dog:frame' event on the window for each of its first complete frames.
	SafeEngine['reportsFrames'] = true;

	return SafeEngine;
}());
if (typeof window !== 'undefined') {
	window['Engine'] = Engine;
}
