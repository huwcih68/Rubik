import Cube from 'cubejs';
import {normalize} from '../core/engine';
export const algorithms=[
{name:'Sexy Move',group:'Nền tảng',alg:"R U R' U'",purpose:'Chu kỳ góc và cạnh bên phải.',recognize:'Bài tập phối hợp bốn nước, giữ mặt trắng ở dưới.'},
{name:'Inverse Sexy Move',group:'Nền tảng',alg:"U R U' R'",purpose:'Đảo chiều Sexy Move.',recognize:'Thực hiện sau Sexy Move để khôi phục khối.'},
{name:'Sledgehammer',group:'F2L',alg:"R' F R F'",purpose:'Đưa cặp góc–cạnh vào khe trước phải.',recognize:'Giữ khe mục tiêu ở phía trước bên phải.'},
{name:'Sune',group:'OLL',alg:"R U R' U R U2 R'",purpose:'Định hướng góc tầng cuối.',recognize:'Một góc vàng hướng lên; giữ góc đó ở trước trái, cạnh vàng đã hướng đúng.'},
{name:'Anti-Sune',group:'OLL',alg:"R U2 R' U' R U' R'",purpose:'Trường hợp ngược Sune.',recognize:'Bài tập được tạo bằng nghịch đảo công thức để bảo đảm khớp hướng.'},
{name:'T-Perm',group:'PLL',alg:"R U R' U' R' F R2 U' R' U' R U R' F'",purpose:'Đổi hai góc và hai cạnh tầng cuối.',recognize:'Một cặp góc cùng màu ở mặt trái; cặp cạnh cần đổi ở trái và phải.'},
{name:'Y-Perm',group:'PLL',alg:"F R U' R' U' R U R' F' R U R' U' R' F R F'",purpose:'Đổi hai góc chéo và hai cạnh tầng cuối.',recognize:'Các góc cần đổi nằm chéo nhau; giữ đúng hướng bài tập.'},
{name:'Dấu cộng vàng',group:'LBL',alg:"F R U R' U' F'",purpose:'Định hướng cạnh vàng, giữ hai tầng dưới.',recognize:'Vạch vàng nằm ngang; với chữ L, đặt hai nhánh ở sau và trái.'},
{name:'Cạnh tầng giữa phải',group:'LBL',alg:"U R U' R' U' F' U F",purpose:'Chèn cạnh trước–trên vào khe trước–phải.',recognize:'Cạnh trên không chứa vàng, màu trước khớp tâm trước, màu còn lại khớp tâm phải.'},
{name:'Hoán vị cạnh Ua',group:'PLL',alg:"R U' R U R U R U' R' U' R2",purpose:'Chu kỳ ba cạnh tầng cuối.',recognize:'Đặt cạnh đã đúng ở mặt sau; luyện tập từ trạng thái tạo sẵn.'},
];
export const lessons=[
{name:'Dấu cộng trắng',goal:'Bốn cạnh trắng đúng cả màu trắng và màu tâm bên cạnh.',tip:'Giữ trắng ở dưới. Đưa từng cạnh trắng lên trên, căn màu cạnh với tâm rồi xoay mặt đó 180°.',error:'Dấu cộng trắng có thể đúng màu trắng nhưng sai màu bên cạnh.',alg:'F2'},
{name:'Các góc trắng',goal:'Hoàn thành toàn bộ tầng trắng.',tip:'Đặt góc cần chèn ở trên khe trước phải. Lặp Sexy Move đến khi góc đúng hướng.',error:'Chọn đúng khe bằng cả ba màu của góc.',alg:"R U R' U'"},
{name:'Tầng giữa',goal:'Bốn cạnh tầng giữa về đúng khe.',tip:'Tìm cạnh trên không có vàng, căn màu trước với tâm. Dùng công thức chèn phải khi màu trên thuộc mặt phải.',error:'Không chèn cạnh có màu vàng vào tầng giữa.',alg:"U R U' R' U' F' U F"},
{name:'Dấu cộng vàng',goal:'Bốn cạnh vàng hướng lên, giữ hai tầng dưới.',tip:'Đặt vạch vàng nằm ngang hoặc chữ L ở sau trái rồi thực hiện công thức. Có thể cần lặp.',error:'Ở giai đoạn này, màu cạnh bên chưa cần khớp tâm.',alg:"F R U R' U' F'"},
{name:'Hướng góc vàng',goal:'Toàn bộ mặt vàng hướng lên.',tip:'Sune là một trong các trường hợp định hướng. Dùng bài tập Sune trong thư viện để học đúng cách cầm.',error:'Không áp dụng Sune theo một hướng cố định cho mọi trường hợp.',alg:"R U R' U R U2 R'"},
{name:'Vị trí góc cuối',goal:'Bốn góc tầng cuối về đúng vị trí.',tip:'Quan sát hai màu bên của mỗi góc. T-Perm đổi một cặp góc đồng thời đổi một cặp cạnh.',error:'Góc hướng vàng lên chưa chắc đã đúng vị trí.',alg:"R U R' U' R' F R2 U' R' U' R U R' F'"},
{name:'Vị trí cạnh cuối',goal:'Cả sáu mặt đồng màu.',tip:'Với chu kỳ Ua, đặt cạnh đúng ở mặt sau. Công thức giữ nguyên các góc.',error:'Phân biệt chu kỳ thuận và ngược trước khi thực hiện.',alg:"R U' R U R U R U' R' U' R2"},
];
export function stage(state:string){const c=Cube.fromString(normalize(state));const edge=(i:number)=>c.ep[i]===i&&c.eo[i]===0,corner=(i:number)=>c.cp[i]===i&&c.co[i]===0;if(![4,5,6,7].every(edge))return 0;if(![4,5,6,7].every(corner))return 1;if(![8,9,10,11].every(edge))return 2;if(![0,1,2,3].every(i=>c.eo[i]===0))return 3;if(![0,1,2,3].every(i=>c.co[i]===0))return 4;if(![0,1,2,3].every(corner))return 5;if(![0,1,2,3].every(edge))return 6;return 7;}
