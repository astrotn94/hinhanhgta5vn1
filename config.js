const guidebookConfig = {
    defaultCategory: 'welcome.aboutUs',

    texts: {
        sidebarHeader: 'Danh mục',
        searchPlaceholder: 'Tìm kiếm...',
    },

    categories: {
        welcome: {
            title: 'THÀNH PHỐ SNC',
            icon: 'fas fa-home',
            subcategories: {
                aboutUs: {
                    title: '1.1. Chào mừng đến với Thành phố SNC:',
                    icon: 'fas fa-info-circle',
                    content: `
                    
                        <img src="https://raw.githubusercontent.com/astrotn94/hinhanhgta5vn1/main/banner.png" alt="" style="width:100%; height:auto;"/>
                        <h3>Chào mừng bạn đến với Thành phố SNC</h3>
                        <p>Thành phố SNC không chỉ là một máy chủ giải trí, mà là một Cộng đồng Nhập vai & Đầu tư bền vững. Chúng tôi hướng đến việc tạo ra một môi trường giả lập chân thực, nơi mỗi cá nhân đều có cơ hội phát triển sự nghiệp, xây dựng đế chế và kết nối cùng những người chơi có cùng đam mê</p>

                        <ul>
                            <li>Trước khi bắt đầu chơi, vui lòng nghiên cứu kỹ thông tin, quy tắc và cách chơi trong thành phố từ tài liệu này</li>
                            <li>Khi người chơi đã gia nhập thành phố, điều đó đồng nghĩa với việc bạn mặc định chấp nhận mọi quy định và điều khoản tại đây</li>
                            <li>Bất kỳ hành vi nào vi phạm quy định của máy chủ sẽ bị xử phạt tương ứng. Đội ngũ Admin là người thực thi luật và quyết định của họ là quyết định cuối cùng</li>
                        </ul>


                        <h3>Liên kết</h3>

                        
                        <p>
                            <img src="https://img.icons8.com/fluency/48/facebook-new.png" 
                                style="width:30px; height:30px; vertical-align:middle; margin-right:6px;">
                            <a href="javascript:openExternalLink('https://www.facebook.com/profile.php?id=100069148513884')">Fanpage</a>
                        </p>

                        <p>
                            <img src="https://static.cdnlogo.com/logos/d/23/discord-thumb.png" 
                                style="width:30px; height:30px; vertical-align:middle; margin-right:6px;">
                            <a href="javascript:openExternalLink('https://discord.gg/snc')">Discord</a>
                        </p>


                    `
                },
                rules: {
                    title: '1.2. Luật Thành phố SNC:',
                    icon: 'fas fa-gavel',
                    content: `
                         <img src="https://raw.githubusercontent.com/astrotn94/hinhanhgta5vn1/main/banner.png" alt="" style="width:100%; height:auto;"/>
                        <h3>Giải thích ngắn gọn về OOC và IC:</h3>
                        <ul>
                            <li>OOC (out of character): Ngoài đời thực và không dính líu gì đến game.,</li>
                            <li>IC (in character): Đóng vai làm một người khác (trong game).</li>
                        </ul>
                        <h3>Ý thức: Ban 7 / 14 / 30 / vĩnh viễn</h3>
                        <ul>
                            <li>Không được sử dụng lời lẽ lăng mạ, xúc phạm gây khó chịu đến người khác (Bao gồm: Chửi, văng tục, cà khịa, emote, vác xác,…)</li>
                            <li>Không sử dụng lời lẽ lăng mạ, xúc phạm đến văn hoá, sắc tộc, giới tính, tôn giáo hay kinh tế của bất kì cá nhân nào.</li>
                            <li>TUYỆT ĐỐI KHÔNG NỔ ĐỊA CHỈ TRÁNH BỊ BAN VĨNH VIỄN</li>
                            <li>Không sử dụng lời lẽ mang tính chất quấy rối đối với bất kì cá nhân nào. (Nam, nữ hoặc giới tính khác)</li>
                            <li>Không bàn về chuyện chính trị trừ CHỬI MẤY THẰNG ///</li>
                            <li>Không cố ý tạo DRAMA. [Không cố tình đổi tên giống người khác, xuyên tạc tên… vân vân và mây mây (có tính cà khịa và fake tên gây drama và hiểu lầm giữa các member)]</li>
                            <li>Không phá game. (Dùng các hành vi non-roleplay)</li>
                            <li>Không phân biệt vùng miền</li>
                        </ul>
                        <h3>Car Ramming: Ban 7 / 14 / 30 / vĩnh viễn</h3>
                        <ul>
                            <li>Sử dụng phương tiện để gây sát thương hoặc gây rối đến người khác</li>
                        </ul>
                        <h3>Combat Logout: Ban 7 / 14 / 30 / vĩnh viễn</h3>
                        <ul>
                            <li>Thoát khỏi game khi gặp tình huống bất lợi (bị bắt, đang combat nhưng thua)</li>
                        </ul>
                        <h3>Sử dụng phần mềm thứ 3: Vĩnh viễn</h3>
                        <ul>
                            <li>Hack/cheat các loại đều bị cấm sử dụng</li>
                            <li>Hack/cheat ban 30 ngày , wipe tài khoản . Tái phạm ban Vĩnh Viễn</li>
                        </ul>
                        <h3>BUG / Góc lag: Ban 14 / 30 đối với trường hợp nhẹ. Ban vĩnh viễn đối với trường hợp nặng. Đồng thời, thu hồi lại các vật phẩm BUG được kể cả vật phẩm gốc</h3>
                        <ul>
                            <li>Lạm dụng bug trong server để chuộc lợi cho bản thân</li>
                            <li>Đứng ở những góc người khác thấy mình tàng hình và các góc lag khác gây lợi thế cho bản thân</li>
                        </ul>
                        <h3>Camp xác: Ban 7 / 14 / 30 / vĩnh viễn</h3>
                        <ul>
                            <li>Giết người chơi nào đó nhiều lần không cho SOS cứu hoặc camp tại bệnh viện</li>
                        </ul> 
                        <h3>Đá STREAM: Ban 14 / 30 / vĩnh viễn</h3>
                        <ul>
                            <li>Đi theo STREAMER liên tục hoặc không gọi tên ROLEPLAY của STREAMER</li>
                        </ul> 
                        <h3>SCAM: Ban vĩnh viễn</h3>
                        <ul>
                            <li>Không tin tưởng bất kì người chơi nào cho dù là bạn của mình. Khuyến cáo giao dịch thông qua ADMIN. (Bị lừa admin sẽ không hoàn trả đồ)</li>
                        </ul> 
                        <ul>
                            <li>HÌNH PHẠT: NEWBIE vào server sẽ được ưu tiên hình phạt cao nhất</li>
                        </ul>
                        <h3>Xúc phạm ADMIN / HELPER: Ban vĩnh viễn GAME + DISCORD</h3>
                        <ul>
                            <li>Các hành vi xúc phạm, chửi rủa, gây mâu thuẫn đối với Admin/Dev/Helper (hoặc người liên quan đến Admin/Helper) đều bị nghiêm cấm</li>
                        </ul> 
                        <ul>
                            <li>Các hành vi xúc phạm , chữi rủa , gây mâu thuẫn đối với Người có role Tổ Chức điều bị nghiêm cấm</li>
                        </ul>
                        <h3>TOXIC thiếu ý thức: Ban 30 ngày (lần 1) / vĩnh viễn (lần 2)</h3>
                        <ul>
                            <li>Những người chơi toxic, cà khịa, thiếu ý thức từ trong game đến discord gây mất đoàn kết</li>
                        </ul> 
                        <ul>
                            <li>Các hành vi xúc phạm , chữi rủa , gây mâu thuẫn đối với Người có role Tổ Chức điều bị nghiêm cấm</li>
                        </ul>  
                        <h3 style="color: red;">Cấm toàn bộ mod mất object (nước, nước trong, cửa, cây... vân vân và mây mây) và các mod hổ trợ như xe bể bánh vẫn chạy 1 cách bình thường (xe khi bể bánh chỉ có chạy 1 đường thẳng ở tốc độ cao và quẹo qua lại ở tốc độ rất thấp) - phát hiện ban VĨNH VIỄN</h3>
                        <h3 style="color: red;">Mong mọi người hãy đọc kĩ luật để phòng tránh những trường hợp BAN xảy ra không đáng có</h3>
                

                    `
                },
                playGuide: {
                    title: '1.3. Hướng dẫn cách chơi cho người mới:',
                    icon: 'fas fa-book',
                    content: `
                        <img src="https://raw.githubusercontent.com/astrotn94/hinhanhgta5vn1/main/banner.png" alt="" style="width:100%; height:auto;"/>
                        <h3><span style="color: orange;">Hướng dẫn nhận quà tân thủ:</span> Nhấn F6 → Chọn mục “GIFTCODE” nhập code "SNCTANTHU" nhận quà</h3>
                        <h3 style="font-size:14px">Quà tân thủ bao gồm: 10.000 tiền ingame , 8 hamburger, 8 chai nước, 2 thẻ boost 25% kinh nghiệm trong 30p, 1 thẻ boost 50% kinh nghiệm trong 30p, 1 thẻ đổi tên, 4 máy chích ếch và 1 chiếc xe máy</h3>
                        <h3><span style="color: orange;">Lưu ý:</span>Những phần quà nằm trong code tân thủ bạn sẽ không đưa được cho người chơi khác.</h3>
                        <h3>Hướng dẫn nút cơ bản:</h3>
                        <ul>
                            <li>F1: Điện thoại (Yêu cầu có điện thoại trong túi đồ)</li>
                            <li>F2: Kho đồ</li>
                            <li>F3: Emote</li>
                            <li>F6: Shop donate</li>
                            <li>F10: Bảng người chơi</li>
                            <li>TAB: Túi đồ phụ kiện (Súng, dao...)</li>
                            <li>B: Cài dây an toàn</li>
                            <li>L: Mở cốp xe</li>
                            <li>G: Menu tính năng
                                <ul>
                                    <li>Cá nhân
                                        <ul>
                                            <li>Nhập Giftcode</li>
                                            <li>Cài đặt cá nhân: Dùng để hiệu chỉnh citizen</li>
                                            <li>Cứu người: Phải có medkit mới có thể cứu</li>
                                            <li>Xem hóa đơn: Dùng để check hóa đơn của SOS</li>
                                            <li>Menu chính: Dùng để coi VIP (Đặc quyền VIP, nạp tiền); Nhiệm vụ (Nhật ký nhiệm vụ. Khi hoàn thành những nhiệm vụ này sẽ hỗ trợ lên EXP của nhân vật); Phần thưởng (Nhận phần thưởng khi lên cấp độ); Sự nghiệp (Lộ 
                                                trình phát triển); Hoạt động (Lịch sủ nạp tiền, số tiền đã nạp, Lịch sử số người chơi bạn đã mời)</li>
                                            <li>Vác xác (Dùng để vác xác người chết)</li>
                                            <li>Quản lý Gang nhóm (Dùng để hỗ trợ khi bạn gia nhập Gang nhóm riêng)</li>
                                        </ul>
                                    </li>
                                    <li>Tương tác
                                        <ul>
                                            <li>Đưa đồ (Trao vật phẩm cho người chơi gần nhất)</li>
                                            <li>Mời vào nhóm (Khi muốn mời người chơi gần nhất vào gang nhóm)</li>
                                            <li>Giao dịch với người chơi</li>
                                        </ul>
                                    </li>
                                    <li>Giải trí
                                        <ul>
                                            <li>Tự kết liễu (kill) bản thân</li>
                                            <li>Loto (Yêu cầu đủ 5 người chơi thì mới bắt đầu được ván chơi)</li>
                                            <li>Kiểm tra giá trị vật phẩm (ở Chợ Phiên)</li>
                                            <li>Top người chơi (Top online/ Top doante/ Top farm)</li>
                                            <li>Sửa tâm ngắm cá nhân</li>
                                            <li>Nhảy troll (Troll người được chỉ định)</li>
                                        </ul>
                                    </li>
                                </ul>
                            </li>

                        </ul>

                        <p>
                            Nếu gặp vấn đề hoặc cần liên hệ, có thể thông báo qua hệ thống Ticket trên Discord của server.  
                            Đội ngũ sẽ phản hồi sớm nhất có thể.
                        </p>
                    `
                },
                ViecLam: {
                    title: '1.4. Hướng dẫn nhận nghề:',
                    icon: 'fas fa-book',
                    content: `
                        <img src="https://raw.githubusercontent.com/astrotn94/hinhanhgta5vn1/main/banner.png" alt="" style="width:100%; height:auto;"/>
                        <h3>Bước 1: Đến <span style="color: white; font-weight:bold">Trung tâm việc làm i</span> để nhận việc</h3>
                        <img src="https://r2.fivemanage.com/G4FoaAbyNozn0xQUst4WK/download.jpg" alt="" style="width:100%; height:auto;"/>
                        <p>
                            Lưu ý: Nếu bạn vừa tạo nhân vật thì có thể bỏ qua bước 1, vì nơi bạn đứng chính là trung tâm việc làm
                        </p>
                        <h3>Bước 2: Nhấn phím E để nhận công việc mà bạn muốn nhận tại dấu ?</h3>
                        <img src="https://r2.fivemanage.com/G4FoaAbyNozn0xQUst4WK/download(1).jpg" alt="" style="width:100%; height:auto;"/>
                        <p>
                            Hướng dẫn những nghề dành cho người mới ở Thành phố SNC: Dân cư có thể truy cập vào
                        </p>
                        <p>
                            <span style="color: aqua;">#🪓・nghề-nghiệp</span> ở Discord của SNC
                        </p>
                    `
                },
                HuongDanNghe: {
                    title: '1.5. Hướng dẫn nghề:',
                    icon: 'fas fa-book',
                    content: `
                        <img src="https://raw.githubusercontent.com/astrotn94/hinhanhgta5vn1/main/banner.png" alt="" style="width:100%; height:auto;"/>
                        
                        <h3>Nghề Giao Pizza 🍕</h3>
                        
                        <h4>Bước 1: Nhận việc</h4>
                        <ul>
                            <li>Đến <strong>Trung Tâm Việc Làm</strong> (biểu tượng chữ J)</li>
                            <li>Gặp NPC và nhấn [E] để mở menu</li>
                            <li>Chọn công việc <strong>Giao Pizza</strong></li>
                        </ul>
                        
                        <h4>Bước 2: Bắt đầu công việc</h4>
                        <ul>
                            <li>Di chuyển đến vị trí Blip (Giao Pizza)</li>
                            <li>Đi tới vòng tròn màu xanh</li>
                            <li>Nhấn [E] để bắt đầu giao hàng</li>
                        </ul>
                        
                        <h4>Bước 3: Giao hàng</h4>
                        <ul>
                            <li>Một chiếc xe máy sẽ xuất hiện</li>
                            <li>Lái xe đến các điểm GPS trên bản đồ</li>
                            <li>Giao đủ <strong>5 đơn hàng</strong> cho khách</li>
                        </ul>
                        
                        <h4>Bước 4: Hoàn thành</h4>
                        <ul>
                            <li>Sau khi giao xong, quay về công ty</li>
                            <li>Trả xe để kết thúc công việc</li>
                        </ul>
                        
                        <hr style="margin: 20px 0; border: 1px dashed #444;">
                        
                        <h3>Nghề Chích Ếch 🐸</h3>
                        
                        <h4>Bước 1: Nhận việc</h4>
                        <ul>
                            <li>Đến <strong>Trung Tâm Việc Làm</strong> (biểu tượng chữ J)</li>
                            <li>Gặp NPC và nhấn [E] để mở menu</li>
                            <li>Chọn nghề <strong>Chích Ếch</strong></li>
                            <li>Mua <strong>Máy Chích Ếch</strong> tại cửa hàng tạp hóa để bắt đầu công việc</li>
                        </ul>
                        
                        <h4>Bước 2: Chích Ếch</h4>
                        <ul>
                            <li>Di chuyển đến vị trí Blip (Chích Ếch)</li>
                            <li>Tiến hành chích ếch</li>
                            <li>Chích một con là nạp đạn <strong>5 giây</strong></li>
                        </ul>
                        
                        <h4>Bước 3: Bán Ếch</h4>
                        <ul>
                            <li>Di chuyển đến khu <strong>Chợ Phiên</strong> ở Công viên đối diện Gara trung tâm để bán</li>
                        </ul>
                    `
                },
                CamNhung: {
                    title: '1.6. Những điều nghiêm cấm tại Thành phố SNC',
                    icon: 'fas fa-ban',
                    content: `
                        <img src="https://raw.githubusercontent.com/astrotn94/hinhanhgta5vn1/main/banner.png" alt="" style="width:100%; height:auto;"/>
                        <h3>Những điều nghiêm cấm tại Thành phố SNC</h3>
                        
                        <ul>
                            <li><strong>Nghiêm cấm mạo danh Admin</strong> trong mọi trường hợp, dù là lấy danh nghĩa, coi thường, xuyên tạc hoặc nói xấu gây thiệt hại cho đất nước/đội ngũ nhân viên.</li>
                            
                            <li><strong>Cấm các ngành nhà nước/người dân/băng đảng mặc trang phục</strong> của các ngành nhà nước khác/băng đảng khác không đúng với vai trò của mình.</li>
                            
                            <li><strong>Cấm lợi dụng các lỗ hổng của game</strong> hoặc tất cả các loại Bug để trục lợi cá nhân.</li>
                            
                            <li><strong>Cấm quảng cáo, quảng bá hoặc lôi kéo</strong> người khác sang chơi tại máy chủ khác.</li>
                            
                            <li><strong>Cấm mua bán OOC</strong> (vật phẩm ngoài game/tiền thật) trong mọi trường hợp.</li>
                            
                            <li><strong>Cấm lợi dụng các kẽ hở của luật pháp thành phố</strong> để trục lợi trong quá trình sinh sống.</li>
                            
                            <li><strong>Cấm mặc trang phục không tay, không chân</strong> hoặc tàn hình ở trong thành phố.</li>
                            
                            <li><strong>Cấm mang những chuyện đã bị xử phạt</strong> lên đăng bài bôi nhọ hoặc đăng lên Mạng xã hội trong mọi trường hợp.</li>
                            
                            <li><strong>Cấm vứt xác xuống vùng nước sâu</strong> quá đầu gối và cấm đưa xác đến các điểm Bug trong mọi trường hợp.</li>
                            
                            <li><strong>Cấm sử dụng Emote</strong> khi đang giao tranh.</li>
                        </ul>
                    `
                },
                QuyDinhDangBai: {
                    title: '1.7. Quy định đăng bài trên Group SNC',
                    icon: 'fas fa-newspaper',
                    content: `
                        <img src="https://raw.githubusercontent.com/astrotn94/hinhanhgta5vn1/main/banner.png" alt="" style="width:100%; height:auto;"/>
                        <h3>Quy định đăng bài trên Group "GTA5 Việt Nam - Thành Phố SNC"</h3>
                        
                        <h4>Cấm đăng thông tin OOC</h4>
                        <p>Nghiêm cấm mang các thông tin OOC (thông tin đời thực, không liên quan đến trong game) lên Group trong mọi trường hợp.</p>
                        
                        <h4>Cấm đăng liên kết Social Media bên ngoài thành phố</h4>
                        <p>Nghiêm cấm đăng các link như: Discord / Youtube / Facebook / TikTok không liên quan đến SNC và các nền tảng khác không thuộc phạm vi trong SNC.</p>
                        <p><strong>Ngoại lệ:</strong> Được phép đăng link Discord nếu đó là hình ảnh IC (hình ảnh chụp trong game) liên quan đến thành phố.</p>
                        
                        <h4>Cấm giả mạo thân phận của người khác</h4>
                        <p>Nghiêm cấm giả danh tài khoản của người chơi khác để gây hiểu lầm hoặc bôi nhọ.</p>
                        
                        <h4>LƯU Ý:</h4>
                        <ul>
                            <li>Cấm đăng bài để lăng mạ, chửi bới xúc phạm người chơi khác (OOC) hoặc bôi nhọ BQT.</li>
                            <li>Mọi hình ảnh đăng lên phải đảm bảo tính thẩm mỹ, không chứa nội dung nhạy cảm, toxic hoặc đả kích chính trị.</li>
                            <li><strong>KHÔNG VI PHẠM LUẬT SERVER</strong></li>
                        </ul>
                    `
                },
                MangXaHoi: {
                    title: '1.8. Thông tin Mạng xã hội của SNC',
                    icon: 'fas fa-share-alt',
                    content: `
                        <img src="https://raw.githubusercontent.com/astrotn94/hinhanhgta5vn1/main/banner.png" alt="" style="width:100%; height:auto;"/>
                        <h3>Thông tin Mạng xã hội của SNC</h3>
                        
                        <ul>
                            <li>
                                <img src="https://cdn-icons-png.flaticon.com/24/5968/5968756.png" 
                                    style="width:24px; height:24px; vertical-align:middle; margin-right:8px;">
                                <strong>Discord:</strong> 
                                <a href="javascript:openExternalLink('https://discord.gg/snc')">https://discord.gg/snc</a>
                            </li>
                            <li>
                                <img src="https://img.icons8.com/color/48/tiktok--v1.png" 
                                    style="width:24px; height:24px; vertical-align:middle; margin-right:8px;">
                                <strong>TikTok:</strong> 
                                <a href="javascript:openExternalLink('https://www.tiktok.com/@snc.com.vn')">https://www.tiktok.com/@snc.com.vn</a>
                            </li>
                            <li>
                                <img src="https://img.icons8.com/color/48/facebook-new.png" 
                                    style="width:24px; height:24px; vertical-align:middle; margin-right:8px;">
                                <strong>Fanpage:</strong> 
                                <a href="javascript:openExternalLink('https://www.facebook.com/profile.php?id=100069148513884')">https://www.facebook.com/profile.php?id=100069148513884</a>
                            </li>
                            <li>
                                <img src="https://img.icons8.com/fluency/48/group-foreground-selected.png" 
                                    style="width:24px; height:24px; vertical-align:middle; margin-right:8px;">
                                <strong>Group:</strong> 
                                <a href="javascript:openExternalLink('https://www.facebook.com/share/g/17YKbuRhdi/')">https://www.facebook.com/share/g/17YKbuRhdi/</a>
                            </li>
                        </ul>
                    `
                },
            }
        }
    }
};
